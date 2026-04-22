const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const statusMessage = document.getElementById('statusMessage');
const submitBtn = form.querySelector('.submit-btn');

// Validation functions
function validateName(name) {
    return name.trim().length >= 2;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

function showError(inputElement, errorElement, message) {
    inputElement.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function clearError(inputElement, errorElement) {
    inputElement.classList.remove('error');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

// Real-time validation
nameInput.addEventListener('blur', () => {
    const nameError = document.getElementById('nameError');
    if (!validateName(nameInput.value)) {
        showError(nameInput, nameError, 'Name must be at least 2 characters');
    } else {
        clearError(nameInput, nameError);
    }
});

emailInput.addEventListener('blur', () => {
    const emailError = document.getElementById('emailError');
    if (!validateEmail(emailInput.value)) {
        showError(emailInput, emailError, 'Please enter a valid email address');
    } else {
        clearError(emailInput, emailError);
    }
});

messageInput.addEventListener('blur', () => {
    const messageError = document.getElementById('messageError');
    if (!validateMessage(messageInput.value)) {
        showError(messageInput, messageError, 'Message must be at least 10 characters');
    } else {
        clearError(messageInput, messageError);
    }
});

// Form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all fields
    let isValid = true;
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    if (!validateName(nameInput.value)) {
        showError(nameInput, nameError, 'Name must be at least 2 characters');
        isValid = false;
    } else {
        clearError(nameInput, nameError);
    }

    if (!validateEmail(emailInput.value)) {
        showError(emailInput, emailError, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError(emailInput, emailError);
    }

    if (!validateMessage(messageInput.value)) {
        showError(messageInput, messageError, 'Message must be at least 10 characters');
        isValid = false;
    } else {
        clearError(messageInput, messageError);
    }

    if (!isValid) {
        return;
    }

    // Disable button and show loading message
    submitBtn.disabled = true;
    statusMessage.textContent = 'Sending message...';
    statusMessage.className = 'status-message loading';

    try {
        const response = await fetch('/api/send-message', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: nameInput.value,
                email: emailInput.value,
                message: messageInput.value,
            }),
        });

        const data = await response.json();

        if (response.ok) {
            statusMessage.textContent = '✓ Message sent successfully! We will get back to you soon.';
            statusMessage.className = 'status-message success';
            form.reset();

            // Clear success message after 5 seconds
            setTimeout(() => {
                statusMessage.textContent = '';
                statusMessage.className = 'status-message';
            }, 5000);
        } else {
            statusMessage.textContent = '✗ Error: ' + (data.message || 'Failed to send message');
            statusMessage.className = 'status-message error';
        }
    } catch (error) {
        console.error('Error:', error);
        statusMessage.textContent = '✗ Error: Unable to send message. Please try again.';
        statusMessage.className = 'status-message error';
    } finally {
        submitBtn.disabled = false;
    }
});
