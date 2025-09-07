

document.getElementById('resumeForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        education: document.getElementById('education').value.trim(),
        skills: document.getElementById('skills').value.trim(),
        experience: document.getElementById('experience').value.trim(),
        projects: document.getElementById('projects')?.value.trim(),
        certifications: document.getElementById('certifications')?.value.trim()  ,
        achievements: document.getElementById('achievements')?.value.trim()  ,
        languages: document.getElementById('languages')?.value.trim()  ,
        hobbies: document.getElementById('hobbies')?.value.trim()   
    };

    // Validate
    if (!formData.fullName || !formData.email || !formData.phone ||
        !formData.education || !formData.skills || !formData.experience) {
        alert('Please fill in all required fields.');
        return;
    }

    // Save data to localStorage
    localStorage.setItem('resumeData', JSON.stringify(formData));

     // Keep selected template
  const template = localStorage.getItem("selectedTemplate") || "default";
  localStorage.setItem("resumeTemplate", template);

    // Open resume in new page
    window.open('preview.html', '_blank');
});



function printResume() {
    // Hide the print button before printing
    const printBtn = document.querySelector('.print-btn');
    printBtn.style.display = 'none';

    // Trigger print dialog
    window.print();

    // Show the button again after printing
    setTimeout(() => {
        printBtn.style.display = 'block';

         localStorage.removeItem("resumeTemplate");
    }, 1000);
}

// Add some interactive effects
document.querySelectorAll('input, textarea').forEach(element => {
    element.addEventListener('focus', function () {
        this.parentElement.style.transform = 'translateY(-2px)';
    });

    element.addEventListener('blur', function () {
        this.parentElement.style.transform = 'translateY(0)';
    });
});

function loadProfile() {
    fullName.value = localStorage.getItem(getKey("profileName")) || "";
    email.value = localStorage.getItem(getKey("profileEmail")) || "";
    phone.value = localStorage.getItem(getKey("profilePhone")) || "";
    profilePic.src = localStorage.getItem(getKey("profileImage")) || "default-avatar.png";
    const profileImageUrl = localStorage.getItem(getKey("profileImage")) || "default-avatar.png";
    profilePic.src = profileImageUrl;
    document.getElementById("logo-img").src = profileImageUrl;

}