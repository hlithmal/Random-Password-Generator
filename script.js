// Get all elements
const lengthSlider = document.getElementById('lengthSlider');
const lengthValue = document.getElementById('lengthValue');
const passBox = document.getElementById('passBox');
const lowercase = document.getElementById('lowercase');
const uppercase = document.getElementById('uppercase');
const numbers = document.getElementById('numbers');
const symbols = document.getElementById('symbols');
const genBtn = document.getElementById('genBtn');
const copyBtn = document.getElementById('copyBtn');
const strengthBar = document.getElementById('strengthBar');
const toast = document.getElementById('toast');
const themeToggle = document.getElementById('themeToggle');

// Character sets
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+-=[]{}|;':\",./<>?";

// Update length value display
lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = lengthSlider.value;
    generatePassword();
});

// Generate password function
function generatePassword() {
    const length = lengthSlider.value;
    let characters = "";
    let password = "";

    // Build character set based on selected options
    if (lowercase.checked) characters += lowercaseLetters;
    if (uppercase.checked) characters += uppercaseLetters;
    if (numbers.checked) characters += numberChars;
    if (symbols.checked) characters += symbolChars;

    // Return if no options selected
    if (characters.length === 0) {
        passBox.value = '';
        strengthBar.className = 'strength-bar';
        return;
    }

    // Generate random password
    for (let i = 0; i < length; i++) {
        password += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    passBox.value = password;
    updateStrength(length);
}

// Update strength indicator
function updateStrength(length) {
    strengthBar.className = 'strength-bar';
    
    if (length <= 10) {
        strengthBar.classList.add('weak');
    } else if (length <= 20) {
        strengthBar.classList.add('medium');
    } else {
        strengthBar.classList.add('strong');
    }
}

// Generate password on button click
genBtn.addEventListener('click', generatePassword);

// Auto-generate when options change
lowercase.addEventListener('change', generatePassword);
uppercase.addEventListener('change', generatePassword);
numbers.addEventListener('change', generatePassword);
symbols.addEventListener('change', generatePassword);

// Copy to clipboard
copyBtn.addEventListener('click', () => {
    if (passBox.value) {
        navigator.clipboard.writeText(passBox.value);
        
        // Show toast notification
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    }
});

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Change icon based on theme
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.innerHTML = `
            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
            </svg>
        `;
    } else {
        themeToggle.innerHTML = `
            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
            </svg>
        `;
    }
});

// Generate initial password on page load
generatePassword();