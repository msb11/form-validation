function setFieldState(inputEl, iconEl, feedbackEl, isValid, errorMsg, successMsg) {
    if (isValid) {
        inputEl.className = 'success';
        iconEl.innerHTML = '<i class="fas fa-check-circle"></i>';
        iconEl.className = 'field-icon success-icon';
        feedbackEl.textContent = successMsg;
        feedbackEl.className = 'feedback success-text';
    } else {
        inputEl.className = 'error';
        iconEl.innerHTML = '<i class="fas fa-times-circle"></i>';
        iconEl.className = 'field-icon error-icon';
        feedbackEl.textContent = errorMsg;
        feedbackEl.className = 'feedback error-text';
    }
}

function clearFieldState(inputEl, iconEl, feedbackEl) {
    inputEl.className = '';
    iconEl.innerHTML = '';
    iconEl.className = 'field-icon';
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
}

function validateName() {
    var input = document.getElementById("contact-name");
    var icon = document.getElementById("name-icon");
    var feedback = document.getElementById("name-error");
    var name = input.value;

    if (name.length === 0) {
        clearFieldState(input, icon, feedback);
        return false;
    }
    if (!name.match(/^[A-Za-z]+\s{1}[A-Za-z]+$/)) {
        setFieldState(input, icon, feedback, false, 'Please enter your full name', '');
        return false;
    }
    setFieldState(input, icon, feedback, true, '', 'Valid name');
    return true;
}

function validatePhone() {
    var input = document.getElementById("contact-number");
    var icon = document.getElementById("phone-icon");
    var feedback = document.getElementById("phone-error");
    var pho = input.value;

    if (pho.length === 0) {
        clearFieldState(input, icon, feedback);
        return false;
    }
    if (!pho.match(/^[6-9][0-9]{9}$/)) {
        setFieldState(input, icon, feedback, false, 'Invalid phone number', '');
        return false;
    }
    setFieldState(input, icon, feedback, true, '', 'Valid phone number');
    return true;
}

function validateEmail() {
    var input = document.getElementById("contact-Email");
    var icon = document.getElementById("email-icon");
    var feedback = document.getElementById("email-error");
    var email = input.value;

    if (email.length === 0) {
        clearFieldState(input, icon, feedback);
        return false;
    }
    if (!email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/)) {
        setFieldState(input, icon, feedback, false, 'Invalid email format', '');
        return false;
    }
    setFieldState(input, icon, feedback, true, '', 'Valid email address');
    return true;
}

function validateMessage() {
    var input = document.getElementById("message");
    var icon = document.getElementById("message-icon");
    var feedback = document.getElementById("message-error");
    var msg = input.value;

    if (msg.length === 0) {
        clearFieldState(input, icon, feedback);
        return false;
    }
    if (msg.length < 30) {
        setFieldState(input, icon, feedback, false, 'At least 30 characters required', '');
        return false;
    }
    setFieldState(input, icon, feedback, true, '', 'Message looks good');
    return true;
}

function validateForm() {
    var nameValid = validateName();
    var phoneValid = validatePhone();
    var emailValid = validateEmail();
    var messageValid = validateMessage();

    // Trigger error display on empty fields on submit
    if (!nameValid) {
        var nameInput = document.getElementById("contact-name");
        if (nameInput.value.length === 0) {
            setFieldState(nameInput, document.getElementById("name-icon"), document.getElementById("name-error"), false, 'Name is required', '');
        }
    }
    if (!phoneValid) {
        var phoneInput = document.getElementById("contact-number");
        if (phoneInput.value.length === 0) {
            setFieldState(phoneInput, document.getElementById("phone-icon"), document.getElementById("phone-error"), false, 'Phone number is required', '');
        }
    }
    if (!emailValid) {
        var emailInput = document.getElementById("contact-Email");
        if (emailInput.value.length === 0) {
            setFieldState(emailInput, document.getElementById("email-icon"), document.getElementById("email-error"), false, 'Email is required', '');
        }
    }
    if (!messageValid) {
        var msgInput = document.getElementById("message");
        if (msgInput.value.length === 0) {
            setFieldState(msgInput, document.getElementById("message-icon"), document.getElementById("message-error"), false, 'Message is required', '');
        }
    }

    if (!nameValid || !phoneValid || !emailValid || !messageValid) {
        var submitError = document.getElementById("submit-error");
        submitError.style.display = 'block';
        submitError.textContent = 'Please fix errors before submitting';
        setTimeout(function () {
            submitError.style.display = 'none';
        }, 3000);
        return false;
    }
}