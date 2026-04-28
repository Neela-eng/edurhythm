// Logic for handling quiz navigation and UI updates

const totalSteps = 8; // 8 Categories
let currentStep = 0; // 0 is Welcome Screen, 1-8 are Categories

// DOM Elements
const sections = document.querySelectorAll('.quiz-section');
const controls = document.getElementById('controls');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const progressBar = document.getElementById('progress-bar');
const currentStepText = document.getElementById('current-step');
const totalStepsText = document.getElementById('total-steps');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    totalStepsText.innerText = totalSteps;
    updateUI();
});

// Go to next section
function nextSection() {
    if (currentStep < totalSteps) {
        currentStep++;
        updateUI();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Go to previous section
function prevSection() {
    if (currentStep > 1) {
        currentStep--;
        updateUI();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Handle form submission
function submitQuiz() {
    // In a real application, you would collect all input values here and send them to a server.
    alert("Assessment Submitted Successfully! Thank you for completing the Edurhythm Quiz.");
    
    // Reset for demo purposes
    currentStep = 0;
    
    // Clear all inputs
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        if(input.type === 'radio' || input.type === 'checkbox') {
            input.checked = false;
        } else {
            input.value = '';
        }
    });

    updateUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Update the User Interface (Sections, Buttons, Progress Bar)
function updateUI() {
    // Hide all sections
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show current section
    if (currentStep === 0) {
        document.getElementById('section-welcome').classList.add('active');
        controls.style.display = 'none'; // Hide next/prev on welcome screen
        progressBar.style.width = '5%'; // Minimal progress
        currentStepText.parentElement.style.opacity = '0'; // Hide step text
    } else {
        document.getElementById(`section-${currentStep}`).classList.add('active');
        controls.style.display = 'flex'; // Show controls
        currentStepText.parentElement.style.opacity = '1';
        
        // Update Step Text
        currentStepText.innerText = currentStep;

        // Update Progress Bar
        const progressPercentage = (currentStep / totalSteps) * 100;
        progressBar.style.width = `${progressPercentage}%`;

        // Handle Next/Submit Buttons
        if (currentStep === totalSteps) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'inline-block';
        } else {
            nextBtn.style.display = 'inline-block';
            submitBtn.style.display = 'none';
        }

        // Handle Prev Button
        if (currentStep === 1) {
            prevBtn.style.opacity = '0.5';
            prevBtn.style.cursor = 'not-allowed';
            prevBtn.onclick = null; // Disable click
        } else {
            prevBtn.style.opacity = '1';
            prevBtn.style.cursor = 'pointer';
            prevBtn.onclick = prevSection; // Re-enable click
        }
    }
}
