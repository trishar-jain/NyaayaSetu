import os
import re

html_file = 'web-platform/index.html'
with open(html_file, 'r', encoding='utf-8') as f:
    html = f.read()

# Replace Email and Phone inputs in form-register
old_contact_html = r"""                        <div class="form-group">
                            <label>Email ID</label>
                            <input type="email" id="reg-email" required>
                        </div>
                        <div class="form-group">
                            <label>Mobile Number</label>
                            <div class="input-action">
                                <input type="tel" id="reg-phone" required>
                                <button type="button" class="btn btn-small btn-secondary" onclick="showToast('OTP Sent! (Simulated)', 'success')">Get OTP</button>
                            </div>
                        </div>"""

new_contact_html = """                        <div class="form-row">
                            <div class="form-group" style="flex:1;">
                                <label>Email ID</label>
                                <div class="input-action d-flex flex-column" style="gap: 0.5rem;">
                                    <input type="email" id="reg-email" placeholder="example@mail.com" required>
                                    <button type="button" class="btn btn-small btn-outline w-100" id="btn-otp-email" onclick="requestOTP('email')">Verify Email</button>
                                </div>
                            </div>
                            <div class="form-group" style="flex:1;">
                                <label>Mobile Number</label>
                                <div class="input-action d-flex flex-column" style="gap: 0.5rem;">
                                    <input type="tel" id="reg-phone" placeholder="+91 xxxxx xxxxx" required>
                                    <button type="button" class="btn btn-small btn-outline w-100" id="btn-otp-phone" onclick="requestOTP('phone')">Verify Mobile</button>
                                </div>
                            </div>
                        </div>
                        <input type="hidden" id="email-verified" value="false">
                        <input type="hidden" id="phone-verified" value="false">
"""

if 'id="reg-email"' in html and 'btn-otp-email' not in html:
    html = html.replace(old_contact_html, new_contact_html)

# Add OTP Modal if not present
otp_modal_html = """
    <!-- OTP Verification Modal -->
    <div id="otp-verify-modal" class="modal hidden">
        <div class="modal-content glass-panel text-center" style="max-width: 400px;">
            <span class="close-modal" onclick="closeModal('otp-verify-modal')">&times;</span>
            <i class="ri-shield-keyhole-line" style="font-size: 3rem; color: var(--gold);"></i>
            <h3>Verify Contact</h3>
            <p class="text-muted mb-4" id="otp-context-msg">Enter the 4-digit code sent.</p>
            <div class="form-group">
                <input type="text" id="otp-input" placeholder="0000" maxlength="4" style="text-align: center; font-size: 2.5rem; letter-spacing: 1rem; padding: 1rem;">
            </div>
            <button class="btn btn-primary w-100 btn-large" id="btn-verify-otp" onclick="verifyOTP()">Verify Code</button>
        </div>
    </div>
"""
if 'otp-verify-modal' not in html:
    html = html.replace('<!-- Booking Modal -->', otp_modal_html + '\n    <!-- Booking Modal -->')

with open(html_file, 'w', encoding='utf-8') as f:
    f.write(html)


# Now update app.js to have the new requestOTP and verifyOTP logic
js_file = 'web-platform/app.js'
with open(js_file, 'r', encoding='utf-8') as f:
    js = f.read()

otp_logic = """
// OTP Verification Hooks
let currentOtpTargetType = ''; // 'email' or 'phone'

async function requestOTP(type) {
    const contactInput = document.getElementById(`reg-${type}`);
    const contact = contactInput.value.trim();
    if (!contact) {
        showToast(`Please enter a valid ${type}.`, 'error');
        return;
    }
    
    // Disable button to prevent spam
    const btn = document.getElementById(`btn-otp-${type}`);
    btn.disabled = true;
    btn.innerText = 'Sending...';

    try {
        const res = await fetch('/api/send-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contact, type })
        });
        const data = await res.json();
        
        if (data.success) {
            currentOtpTargetType = type;
            document.getElementById('otp-context-msg').innerText = `Enter the 4-digit code sent to ${contact}`;
            document.getElementById('otp-input').value = '';
            document.getElementById('otp-verify-modal').classList.remove('hidden');
            showToast('Verification Code sent!', 'info');
        } else {
            showToast(data.error || 'Failed to send OTP', 'error');
            btn.disabled = false;
        }
    } catch(err) {
        showToast('Server error. Ensure backend is running.', 'error');
    }
    btn.innerText = `Verify ${type.charAt(0).toUpperCase() + type.slice(1)}`;
    btn.disabled = false;
}

async function verifyOTP() {
    const otp = document.getElementById('otp-input').value.trim();
    if (otp.length !== 4) {
        showToast('Enter valid 4 digit code', 'error');
        return;
    }
    const type = currentOtpTargetType;
    const contact = document.getElementById(`reg-${type}`).value.trim();
    
    // API Call
    try {
        const res = await fetch('/api/verify-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contact, otp })
        });
        const data = await res.json();
        
        if (data.success) {
            document.getElementById(`${type}-verified`).value = "true";
            
            const btn = document.getElementById(`btn-otp-${type}`);
            btn.innerText = 'Verified';
            btn.classList.remove('btn-outline');
            btn.style.backgroundColor = 'var(--success)';
            btn.style.color = '#fff';
            btn.style.borderColor = 'var(--success)';
            btn.disabled = true;
            
            document.getElementById(`reg-${type}`).readOnly = true;
            
            closeModal('otp-verify-modal');
            showToast(`${type} verified successfully!`, 'success');
        } else {
            showToast(data.error || 'Invalid OTP', 'error');
        }
    } catch(err) {
        showToast('Server error.', 'error');
    }
}

// Intercept Registration to enforce verification
const originalHandleReg = handleRegister;
handleRegister = function(e) {
    e.preventDefault();
    const mailVer = document.getElementById('email-verified').value;
    const phoneVer = document.getElementById('phone-verified').value;
    
    if (mailVer !== 'true' || phoneVer !== 'true') {
        showToast('Please verify both Email and Mobile Number before proceeding!', 'error');
        return;
    }
    // Call the original if passed
    currentOtpTargetType = 'none_reg';
    const fakeEvt = { preventDefault: () => {} };
    originalHandleReg(fakeEvt);
};
"""

if 'async function requestOTP' not in js:
    js += '\n' + otp_logic
    with open(js_file, 'w', encoding='utf-8') as f:
        f.write(js)

print("UI and JS updated to interact with backend successfully.")
