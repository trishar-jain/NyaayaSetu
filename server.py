import http.server
import socketserver
import json
import random
import os
import sys
import re

PORT = 8000
DIRECTORY = "web-platform"

# Store generated OTPs in memory keyed by contact (email or phone)
otp_store = {}

def load_credentials():
    username = "educator_setu_admin"
    password = "NyaaySetu_Secure_2026_Educator"
    try:
        # Resolve path to root directory
        root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        cred_path = os.path.join(root_dir, 'teacher_credentials.txt')
        if os.path.exists(cred_path):
            with open(cred_path, 'r', encoding='utf-8') as f:
                content = f.read()
                # Parse lines matching Username: and Password:
                u_match = re.search(r'Username:\s*(\S+)', content)
                p_match = re.search(r'Password:\s*(\S+)', content)
                if u_match:
                    username = u_match.group(1).strip()
                if p_match:
                    password = p_match.group(1).strip()
    except Exception:
        pass
    return username, password

class AuthHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

    def do_GET(self):
        # Support loading student list from database
        if self.path == '/api/get-students':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            
            db_path = os.path.join(DIRECTORY, 'students_db.json')
            data = "[]"
            if os.path.exists(db_path):
                try:
                    with open(db_path, 'r', encoding='utf-8') as f:
                        data = f.read()
                except Exception:
                    data = "[]"
            self.wfile.write(data.encode('utf-8'))
        else:
            super().do_GET()

    def do_POST(self):
        if self.path == '/api/send-otp':
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
            except Exception:
                data = {}
                
            contact = data.get('contact')
            contact_type = data.get('type') # 'email' or 'phone'
            
            if not contact:
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(b'{"success": false, "error": "Contact missing"}')
                return

            # Generate 4 digit OTP
            otp = str(random.randint(1000, 9999))
            otp_store[contact] = otp
            
            # SIMULATE SMS / EMAIL SENDING
            msg = f"\n==============================\n[{'EMAIL' if contact_type == 'email' else 'SMS'}] Sent to: {contact}\nYour NyaaySetu Verification OTP: {otp}\n==============================\n"
            print(msg)
            sys.stdout.flush()
            
            # Also write it to a file so it's super easy to find!
            with open(os.path.join(DIRECTORY, 'LATEST_OTP.txt'), 'w', encoding='utf-8') as f:
                f.write(msg)
            
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(b'{"success": true, "message": "OTP Sent Successfully."}')
            
        elif self.path == '/api/verify-otp':
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            try:
                data = json.loads(post_data.decode('utf-8'))
            except Exception:
                data = {}
                
            contact = data.get('contact')
            user_otp = data.get('otp')
            
            real_otp = otp_store.get(contact)
            if real_otp and str(real_otp) == str(user_otp):
                # Valid
                del otp_store[contact] # mark used
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(b'{"success": true, "message": "Verified"}')
            else:
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(b'{"success": false, "error": "Invalid or expired OTP"}')
                
        elif self.path == '/api/teacher-login':
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            try:
                data = json.loads(post_data.decode('utf-8'))
            except Exception:
                data = {}
                
            u, p = load_credentials()
            req_u = data.get('username')
            req_p = data.get('password')
            
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            
            if req_u == u and req_p == p:
                self.wfile.write(b'{"success": true, "message": "Authenticated"}')
            else:
                self.wfile.write(b'{"success": false, "error": "Invalid username or password"}')
                
        elif self.path == '/api/save-progress':
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            try:
                student = json.loads(post_data.decode('utf-8'))
            except Exception:
                student = {}
                
            name = student.get('name')
            if not name:
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                self.wfile.write(b'{"success": false, "error": "Missing student name"}')
                return
                
            db_path = os.path.join(DIRECTORY, 'students_db.json')
            students = []
            if os.path.exists(db_path):
                try:
                    with open(db_path, 'r', encoding='utf-8') as f:
                        students = json.load(f)
                except Exception:
                    students = []
            
            # Find and update, or append
            idx = next((i for i, s in enumerate(students) if s.get('name') == name), -1)
            if idx != -1:
                students[idx]['score'] = student.get('score', students[idx].get('score', 0))
                students[idx]['class'] = student.get('class', students[idx].get('class', '-'))
                students[idx]['section'] = student.get('section', students[idx].get('section', '-'))
                students[idx]['role'] = student.get('role', 'Student')
            else:
                students.append(student)
                
            try:
                with open(db_path, 'w', encoding='utf-8') as f:
                    json.dump(students, f, indent=4)
                success = True
                err_msg = ""
            except Exception as e:
                success = False
                err_msg = str(e)
                
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            if success:
                self.wfile.write(b'{"success": true, "message": "Progress saved successfully"}')
            else:
                self.wfile.write(f'{{"success": false, "error": "{err_msg}"}}'.encode('utf-8'))
        else:
            self.send_response(404)
            self.end_headers()

# Create public/web-platform directory if it doesn't exist
if not os.path.exists(DIRECTORY):
    os.makedirs(DIRECTORY)

# Fallback basic logic to ensure server runs regardless
with socketserver.TCPServer(("", PORT), AuthHandler) as httpd:
    print(f"\nNyaaySetu Backend running seamlessly at http://localhost:{PORT}")
    print("Check this terminal for logs and educator authentication queries!")
    sys.stdout.flush()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
