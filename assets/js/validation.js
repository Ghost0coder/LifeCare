/* ==========================================================================
   LifeCare — Client-Side Form Validation
   NO personal donor data is stored or transmitted.
   ========================================================================== */

'use strict';

(function () {
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^[+]?[\d\s\-()]{7,18}$/;

  function setErr(el, msg) {
    if (!el) return false;
    const err = document.getElementById(`${el.id}Error`);
    if (msg) {
      el.classList.add('is-invalid');
      el.setAttribute('aria-invalid', 'true');
      if (err) { err.textContent = msg; err.classList.add('visible'); }
      return false;
    }
    el.classList.remove('is-invalid');
    el.removeAttribute('aria-invalid');
    if (err) { err.textContent = ''; err.classList.remove('visible'); }
    return true;
  }

  function makeHexId() {
    const chars = '0123456789abcdef';
    let out = '';
    for (let i = 0; i < 20; i++) out += chars[Math.floor(Math.random() * 16)];
    return out;
  }

  function maskPhone(p) {
    const d = p.replace(/\D/g, '');
    return d.length < 4 ? 'Masked' : `${'*'.repeat(Math.max(d.length - 4, 4))}${d.slice(-4)}`;
  }

  function initRegister() {
    const form = document.getElementById('donorRegistrationForm');
    if (!form) return;

    const fullName = document.getElementById('donorFullName');
    const bloodGroup = document.getElementById('donorBloodGroup');
    const district = document.getElementById('donorDistrict');
    const phone = document.getElementById('donorPhone');
    const email = document.getElementById('donorEmail');
    const age = document.getElementById('donorAge');
    const weight = document.getElementById('donorWeight');
    const hb = document.getElementById('donorHb');
    const consent = document.getElementById('donorConsent');
    const result = document.getElementById('donorConfirmPanel');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      ok = setErr(fullName, fullName.value.trim().length >= 3 ? '' : 'Enter your full name (3+ characters).') && ok;
      ok = setErr(bloodGroup, bloodGroup.value ? '' : 'Select a blood group.') && ok;
      ok = setErr(district, district.value ? '' : 'Select a district.') && ok;
      ok = setErr(phone, PHONE_RE.test(phone.value.trim()) ? '' : 'Enter a valid phone number.') && ok;
      ok = setErr(email, EMAIL_RE.test(email.value.trim()) ? '' : 'Enter a valid email address.') && ok;
      if (age?.value) ok = setErr(age, Number(age.value) >= 18 && Number(age.value) <= 65 ? '' : 'Age must be 18–65.') && ok;
      if (weight?.value) ok = setErr(weight, Number(weight.value) >= 45 ? '' : 'Weight generally needs to be ≥ 45 kg.') && ok;
      ok = setErr(consent, consent.checked ? '' : 'Please confirm consent for contact-sharing rules.') && ok;

      if (!ok) {
        if (typeof showToast === 'function') showToast('Please fix the highlighted fields.');
        return;
      }

      const eligNotes = [];
      if (hb?.value && Number(hb.value) < 12.5) eligNotes.push('Haemoglobin < 12.5 g/dL (check with blood bank doctor).');

      if (result) {
        result.style.display = 'block';
        result.innerHTML = `
          <div class="card ok" style="margin-top:16px;">
            <strong>✓ Registration Preview Validated (Not Saved)</strong>
            <p style="margin:6px 0 0;font-size:0.9rem;">
              ${typeof esc === 'function' ? esc(fullName.value.trim()) : fullName.value} • Blood Group <b>${bloodGroup.value}</b> • ${district.value} • Contact: ${maskPhone(phone.value)}
            </p>
            ${eligNotes.length ? `<p class="note" style="margin:6px 0 0;">Note: ${eligNotes.join(' ')}</p>` : ''}
            <p class="note" style="margin:6px 0 0;">Demo only — no personal data was stored or transmitted.</p>
          </div>
        `;
        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (typeof showToast === 'function') showToast('Validated! No data was stored.');
      form.reset();
    });
  }

  function initBloodRequest() {
    const form = document.getElementById('bloodRequestForm');
    if (!form) return;

    const patient = document.getElementById('reqPatientName');
    const bg = document.getElementById('reqBloodGroup');
    const units = document.getElementById('reqUnits');
    const dist = document.getElementById('reqDistrict');
    const hosp = document.getElementById('reqHospital');
    const cName = document.getElementById('reqContactName');
    const cPhone = document.getElementById('reqPhone');
    const result = document.getElementById('requestConfirmPanel');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      ok = setErr(patient, patient.value.trim().length >= 2 ? '' : 'Enter patient name or case reference.') && ok;
      ok = setErr(bg, bg.value ? '' : 'Select required blood group.') && ok;
      ok = setErr(units, Number(units.value) >= 1 && Number(units.value) <= 10 ? '' : 'Enter 1–10 units.') && ok;
      ok = setErr(dist, dist.value ? '' : 'Select district.') && ok;
      ok = setErr(hosp, hosp.value.trim().length >= 3 ? '' : 'Enter hospital name.') && ok;
      ok = setErr(cName, cName.value.trim().length >= 2 ? '' : 'Enter contact person name.') && ok;
      ok = setErr(cPhone, PHONE_RE.test(cPhone.value.trim()) ? '' : 'Enter valid phone number.') && ok;

      const urgEl = form.querySelector('input[name="urgency"]:checked');
      const urgErr = document.getElementById('reqUrgencyError');
      if (!urgEl) {
        if (urgErr) { urgErr.textContent = 'Select an urgency level.'; urgErr.classList.add('visible'); }
        ok = false;
      } else if (urgErr) {
        urgErr.textContent = ''; urgErr.classList.remove('visible');
      }

      if (!ok) {
        if (typeof showToast === 'function') showToast('Please complete all required fields.');
        return;
      }

      const id = makeHexId();
      if (typeof window.LifeCareAddPreviewRequest === 'function') {
        window.LifeCareAddPreviewRequest({
          id,
          patient: patient.value.trim(),
          bloodGroup: bg.value,
          units: Number(units.value),
          district: dist.value,
          hospital: hosp.value.trim(),
          urgency: urgEl.value,
          status: 'Pending',
          date: new Date().toISOString().slice(0, 10),
          isSessionPreview: true
        });
      }

      if (result) {
        result.style.display = 'block';
        result.innerHTML = `
          <div class="card ok" style="margin-top:16px;">
            <strong>✓ Preview Request Created (Session Only)</strong>
            <p style="margin:6px 0 0;font-size:0.9rem;">Tracking ID: <code>${id}</code> — paste this ID in the status lookup box to test tracking.</p>
          </div>
        `;
        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (typeof showToast === 'function') showToast('Preview tracking ID generated!');
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initRegister();
    initBloodRequest();
  });
})();
