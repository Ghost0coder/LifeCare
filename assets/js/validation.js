/* ==========================================================================
   LifeCare — Client-Side Form Validation
   Plain Vanilla JS (Accessible ARIA errors, NO persistent data storage)
   ========================================================================== */

'use strict';

(function () {
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_REGEX = /^[+]?[\d\s\-()]{7,18}$/;

  function setFieldError(field, message) {
    if (!field) return false;
    const errorEl = document.getElementById(`${field.id}Error`);
    const isCheckbox = field.type === 'checkbox';
    const wrapper = isCheckbox ? field.closest('.checkbox-group') : null;

    if (message) {
      field.setAttribute('aria-invalid', 'true');
      field.classList.add('is-invalid');
      field.classList.remove('is-valid');
      wrapper?.classList.add('is-invalid');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add('visible');
      }
      return false;
    }

    field.removeAttribute('aria-invalid');
    field.classList.remove('is-invalid');
    if (field.value && !isCheckbox) field.classList.add('is-valid');
    wrapper?.classList.remove('is-invalid');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
    return true;
  }

  function validateText(field, label, minLen = 2) {
    const val = field.value.trim();
    if (!val) return setFieldError(field, `Please enter ${label}.`);
    if (val.length < minLen) return setFieldError(field, `${label} must be at least ${minLen} characters.`);
    return setFieldError(field, '');
  }

  function validateSelect(field, label) {
    if (!field.value) return setFieldError(field, `Please select ${label}.`);
    return setFieldError(field, '');
  }

  function validatePhone(field) {
    const val = field.value.trim();
    if (!val) return setFieldError(field, 'Please enter a contact number.');
    const digits = val.replace(/\D/g, '');
    if (!PHONE_REGEX.test(val) || digits.length < 7 || digits.length > 15) {
      return setFieldError(field, 'Enter a valid phone number (7–15 digits).');
    }
    return setFieldError(field, '');
  }

  function validateEmail(field, required = true) {
    const val = field.value.trim();
    if (!val) {
      return required
        ? setFieldError(field, 'Please enter an email address.')
        : setFieldError(field, '');
    }
    if (!EMAIL_REGEX.test(val)) {
      return setFieldError(field, 'Please enter a valid email address (e.g., name@example.com).');
    }
    return setFieldError(field, '');
  }

  function validateAgeOrUnits(field, label, min, max) {
    if (!field) return true;
    const raw = field.value.trim();
    if (!raw && !field.required) return setFieldError(field, '');
    const num = Number(raw);
    if (!Number.isFinite(num) || num < min || num > max) {
      return setFieldError(field, `${label} must be between ${min} and ${max}.`);
    }
    return setFieldError(field, '');
  }

  function maskPhone(value) {
    const digits = value.replace(/\D/g, '');
    if (digits.length < 4) return 'Masked';
    return `${'*'.repeat(Math.max(digits.length - 4, 4))}${digits.slice(-4)}`;
  }

  /* 1. Donor Registration Form (register.html)
     ======================================================================== */
  function setupDonorRegistrationForm() {
    const form = document.getElementById('donorRegistrationForm');
    if (!form) return;

    const fullName = document.getElementById('donorFullName');
    const bloodGroup = document.getElementById('donorBloodGroup');
    const district = document.getElementById('donorDistrict');
    const phone = document.getElementById('donorPhone');
    const email = document.getElementById('donorEmail');
    const age = document.getElementById('donorAge');
    const consent = document.getElementById('donorConsent');
    const confirmPanel = document.getElementById('donorConfirmPanel');
    const confirmSummary = document.getElementById('donorConfirmSummary');

    const validators = [
      [fullName, () => validateText(fullName, 'your full name', 3)],
      [bloodGroup, () => validateSelect(bloodGroup, 'a blood group')],
      [district, () => validateSelect(district, 'a district')],
      [phone, () => validatePhone(phone)],
      [email, () => validateEmail(email, true)],
      [age, () => validateAgeOrUnits(age, 'Age', 18, 65)],
      [
        consent,
        () =>
          consent.checked
            ? setFieldError(consent, '')
            : setFieldError(consent, 'You must confirm consent for contact-sharing rules before previewing registration.')
      ]
    ];

    validators.forEach(([field, fn]) => {
      if (!field) return;
      const evt = field.tagName === 'SELECT' || field.type === 'checkbox' ? 'change' : 'blur';
      field.addEventListener(evt, fn);
      field.addEventListener('input', () => {
        if (field.classList.contains('is-invalid')) fn();
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let allValid = true;
      let firstInvalid = null;

      validators.forEach(([field, fn]) => {
        if (!field) return;
        const ok = fn();
        if (!ok) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!allValid) {
        firstInvalid?.focus();
        confirmPanel?.classList.remove('visible');
        if (typeof showToast === 'function') {
          showToast('Please review the highlighted fields before submitting.', 'danger');
        }
        return;
      }

      // Render non-persistent preview confirmation (do NOT store in localStorage or send anywhere)
      if (confirmSummary) {
        const escape = typeof escapeHtml === 'function' ? escapeHtml : (v) => String(v);
        confirmSummary.innerHTML = `
          <div><strong>Full Name:</strong> ${escape(fullName.value.trim())}</div>
          <div><strong>Blood Group:</strong> ${escape(bloodGroup.value)}</div>
          <div><strong>District:</strong> ${escape(district.value)}</div>
          <div><strong>Contact:</strong> ${escape(maskPhone(phone.value))} (Masked in preview)</div>
          <div><strong>Email:</strong> ${escape(email.value.trim())}</div>
          <div><strong>Consent Confirmed:</strong> Yes</div>
        `;
      }

      confirmPanel?.classList.add('visible');
      confirmPanel?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      if (typeof showToast === 'function') {
        showToast('Validation passed! Demo preview only — no personal data was stored.', 'success');
      }

      form.reset();
      form.querySelectorAll('.is-valid').forEach((el) => el.classList.remove('is-valid'));
    });

    form.addEventListener('reset', () => {
      form.querySelectorAll('.is-invalid, .is-valid').forEach((el) => {
        el.classList.remove('is-invalid', 'is-valid');
        el.removeAttribute('aria-invalid');
      });
      form.querySelectorAll('.field-error.visible').forEach((el) => {
        el.textContent = '';
        el.classList.remove('visible');
      });
    });
  }

  /* 2. Blood Request Form (blood-requests.html)
     ======================================================================== */
  function setupBloodRequestForm() {
    const form = document.getElementById('bloodRequestForm');
    if (!form) return;

    const patientName = document.getElementById('reqPatientName');
    const bloodGroup = document.getElementById('reqBloodGroup');
    const units = document.getElementById('reqUnits');
    const district = document.getElementById('reqDistrict');
    const hospital = document.getElementById('reqHospital');
    const contactName = document.getElementById('reqContactName');
    const contactPhone = document.getElementById('reqPhone');
    const confirmPanel = document.getElementById('requestConfirmPanel');
    const confirmSummary = document.getElementById('requestConfirmSummary');

    function validateUrgency() {
      const checked = form.querySelector('input[name="urgency"]:checked');
      const errorEl = document.getElementById('reqUrgencyError');
      if (!checked) {
        if (errorEl) {
          errorEl.textContent = 'Please choose an urgency level.';
          errorEl.classList.add('visible');
        }
        return false;
      }
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('visible');
      }
      return true;
    }

    const validators = [
      [patientName, () => validateText(patientName, 'patient name or reference', 2)],
      [bloodGroup, () => validateSelect(bloodGroup, 'the required blood group')],
      [units, () => validateAgeOrUnits(units, 'Units required', 1, 10)],
      [district, () => validateSelect(district, 'a district')],
      [hospital, () => validateText(hospital, 'the hospital name', 3)],
      [contactName, () => validateText(contactName, 'a contact person name', 2)],
      [contactPhone, () => validatePhone(contactPhone)]
    ];

    validators.forEach(([field, fn]) => {
      if (!field) return;
      const evt = field.tagName === 'SELECT' ? 'change' : 'blur';
      field.addEventListener(evt, fn);
      field.addEventListener('input', () => {
        if (field.classList.contains('is-invalid')) fn();
      });
    });

    form.querySelectorAll('input[name="urgency"]').forEach((radio) => {
      radio.addEventListener('change', validateUrgency);
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let allValid = true;
      let firstInvalid = null;

      validators.forEach(([field, fn]) => {
        if (!field) return;
        const ok = fn();
        if (!ok) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      const urgencyOk = validateUrgency();
      if (!urgencyOk) {
        allValid = false;
        if (!firstInvalid) firstInvalid = form.querySelector('input[name="urgency"]');
      }

      if (!allValid) {
        firstInvalid?.focus();
        confirmPanel?.classList.remove('visible');
        if (typeof showToast === 'function') {
          showToast('Please complete all required request fields.', 'danger');
        }
        return;
      }

      const urgencyVal = form.querySelector('input[name="urgency"]:checked').value;
      const escape = typeof escapeHtml === 'function' ? escapeHtml : (v) => String(v);
      const today = new Date().toISOString().slice(0, 10);

      if (confirmSummary) {
        confirmSummary.innerHTML = `
          <div><strong>Patient / Ref:</strong> ${escape(patientName.value.trim())}</div>
          <div><strong>Blood Group:</strong> ${escape(bloodGroup.value)} (${escape(units.value)} unit(s))</div>
          <div><strong>District:</strong> ${escape(district.value)}</div>
          <div><strong>Hospital:</strong> ${escape(hospital.value.trim())}</div>
          <div><strong>Urgency:</strong> ${escape(urgencyVal)}</div>
          <div><strong>Contact:</strong> ${escape(contactName.value.trim())} (${escape(maskPhone(contactPhone.value))})</div>
        `;
      }

      // Preview inside the current page session board only (no storage or backend)
      if (typeof window.LifeCareAddPreviewRequest === 'function') {
        window.LifeCareAddPreviewRequest({
          id: `REQ-PREVIEW-${Math.floor(300 + Math.random() * 699)}`,
          patient: patientName.value.trim(),
          bloodGroup: bloodGroup.value,
          units: Number(units.value),
          district: district.value,
          hospital: hospital.value.trim(),
          urgency: urgencyVal,
          status: 'Preview Only',
          date: today,
          isSessionPreview: true
        });
      }

      confirmPanel?.classList.add('visible');
      confirmPanel?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      if (typeof showToast === 'function') {
        showToast('Request validated and previewed in-memory (not saved to a server).', 'success');
      }

      form.reset();
      form.querySelectorAll('.is-valid').forEach((el) => el.classList.remove('is-valid'));
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupDonorRegistrationForm();
    setupBloodRequestForm();
  });
})();
