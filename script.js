document.addEventListener('DOMContentLoaded', function() {
    // 1. Footer Year Update 
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }

    // 2. Appointment Button Alert 
    // const appointmentBtn = document.querySelector('.appointment-btn');
    // if (appointmentBtn) {
    //     appointmentBtn.addEventListener('click', function() {
    //         alert('Appointment Booking service coming soon! For now, please call us at (021) 34822261-65.');
    //     });
    // }

    // 3. Image Slider Functionality 
    const slider = document.getElementById('image-slider');
    const slides = document.querySelectorAll('.slide');
    const dotsContainer = document.getElementById('slider-dots');
    const totalSlides = slides.length;
    let currentSlide = 0;

    // Create navigation dots
    if (dotsContainer) {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            dot.dataset.index = i;
            dotsContainer.appendChild(dot);
            dot.addEventListener('click', () => moveToSlide(i));
        }
    }

    const dots = document.querySelectorAll('.dot');

    function updateSlider() {
        if (slider) {
            // Move the slider track
            slider.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Update active dot class
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }
    }

    function moveToSlide(index) {
        currentSlide = index;
        updateSlider();
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }

    // Initialize slider and start automatic cycling
    if (slider) {
        updateSlider(); 
        setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    // 4. Statistics Counter Animation 
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = document.querySelectorAll('.count');
                counters.forEach(counter => {
                    const updateCount = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText.replace(/,/g, ''); // Clean up number for calculation
                        
                        // Calculate increment speed (adjust 200 for faster/slower animation)
                        const increment = target / 200; 

                        if (count < target) {
                            counter.innerText = Math.ceil(count + increment);
                            setTimeout(updateCount, 1);
                        } else {
                            counter.innerText = target.toLocaleString(); // Use localeString for thousands separator
                        }
                    };
                    updateCount();
                });
                // Stop observing once the animation has run
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.5 // Trigger when 50% of the section is visible
    });

    const statsSection = document.querySelector('.stats-counter');
    if (statsSection) {
        counterObserver.observe(statsSection);
    }
});

// book appointment------
// --- START CORRECTED APPOINTMENT MODAL LOGIC ---
    // Get all necessary elements for the form
    const modal = document.getElementById('appointmentModal');
        const openBtn = document.getElementById('openModalBtn');
        const form = document.getElementById('appointmentForm');
        const successMessage = document.getElementById('successMessage');
        const closeButtons = document.querySelectorAll('.close-btn, .close-modal-btn');

        // Function to close the modal
        function closeModal() {
            modal.style.display = 'none';
            form.reset();
            form.style.display = 'block';
            successMessage.style.display = 'none';
        }

        // 1. Open Modal on Button Click
        openBtn.addEventListener('click', function() {
            modal.style.display = 'block';
        });

        // 2. Handle form submission
        form.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            // In a real app, you would send formData to a server here (e.g., using fetch or XMLHttpRequest)

            // Hide the form and show the success message
            form.style.display = 'none';
            successMessage.style.display = 'block';
        });

        // 3. Handle modal closing actions
        closeButtons.forEach(button => {
            button.addEventListener('click', closeModal);
        });

        // Close the modal if the user clicks anywhere outside of it
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeModal();
            }
        });
    // JavaScript for Toggling the Mobile Menu
 document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    menuToggle.addEventListener('click', function() {
        mainNav.classList.toggle('active');
        menuToggle.classList.toggle('open'); // Optional: for animating the icon
    });


    
});


    // ... (Your Slider and Counter code continues from here) ...

    document.addEventListener('DOMContentLoaded', function() {
        // Get the elements we need
        const hiddenServices = document.getElementById('hidden-services');
        const viewAllBtn = document.getElementById('view-all-btn');

        // Add a click event listener to the button
        viewAllBtn.addEventListener('click', function(event) {
            // Prevent the default action of the <a> tag (like navigating to a new page)
            event.preventDefault(); 

            // Check if the hidden services are currently visible
            const isVisible = hiddenServices.classList.contains('visible');

            if (isVisible) {
                // If visible, hide them
                hiddenServices.classList.remove('visible');
                // Change button text to "View All Services"
                viewAllBtn.textContent = 'View All Services'; 
            } else {
                // If hidden, show them
                hiddenServices.classList.add('visible');
                // Change button text to "View Less"
                viewAllBtn.textContent = 'View Less'; 
            }


            
        });
    });

    document.addEventListener("DOMContentLoaded", function() {
    const observerOptions = {
        threshold: 0.2 // Jab 20% section nazar aaye tab animation shuru ho
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Bari image dhoondo aur animate karo
                const largeImg = entry.target.querySelector('.service-image-container img:first-child');
                // Choti images dhoondo
                const smallImgs = entry.target.querySelectorAll('.service-img.small-img');

                if (largeImg) largeImg.classList.add('animate-large');
                
                smallImgs.forEach((img, index) => {
                    // Thoda delay taake ek ek karke niche se aayein
                    setTimeout(() => {
                        img.classList.add('animate-small');
                    }, (index + 1) * 300); 
                });

                // Ek baar animate ho jaye to dubara observe karne ki zaroorat nahi
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Saare service sections ko observe karein
    document.querySelectorAll('.service-item').forEach(item => {
        observer.observe(item);
    });
});
    // Trigger counter when section is visible
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) startCounters();
    }, { threshold: 0.5 });
    
    observer.observe(document.querySelector('.stats-counter'));

    
    document.addEventListener('DOMContentLoaded', () => {
    
    // 1. View All Services Toggle
    const viewBtn = document.getElementById('view-all-btn');
    const hiddenServices = document.getElementById('hidden-services');

    viewBtn.addEventListener('click', (e) => {
        e.preventDefault();
        hiddenServices.classList.toggle('show');
        viewBtn.textContent = hiddenServices.classList.contains('show') ? 'Show Less' : 'View All Services';
    });

    // 2. Stats Counter Animation
    const counters = document.querySelectorAll('.count');
    const speed = 200;

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target + (target === 15000 ? '+' : '');
                }
            };
            updateCount();
        });
    };

    // Trigger counter when section is visible
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) startCounters();
    }, { threshold: 0.5 });
    
    observer.observe(document.querySelector('.stats-counter'));

    // 3. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
});

// careers
function openModal(jobTitle) {
    document.getElementById('applyModal').style.display = 'block';
    document.getElementById('job-title-display').innerText = jobTitle;
}

function closeModal1() {
    document.getElementById('applyModal').style.display = 'none';
}

// Form Submission (careers) - guard for pages where form exists
const applicationForm = document.getElementById('applicationForm');
if (applicationForm) {
    applicationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert("Application submitted successfully! Our HR team will contact you soon.");
        closeModal1();
    });
} 

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target == document.getElementById('applyModal')) {
        closeModal1();
    }
}

// contact - guard to run only when contact form exists
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Page refresh hone se rokne ke liye
        
        // Input values
        const nameInput = document.getElementById('name');
        const name = nameInput ? nameInput.value : '';
        const responseMsg = document.getElementById('responseMessage');

        const submitBtn = document.querySelector('.submit-btn');
        if (submitBtn) {
            submitBtn.innerText = "Sending...";
            submitBtn.disabled = true;
        }

        // 1.5 second delay
        setTimeout(() => {
            if (responseMsg) {
                responseMsg.style.color = "green";
                responseMsg.style.padding = "10px";
                responseMsg.style.backgroundColor = "#e8f5e9";
                responseMsg.style.borderRadius = "5px";
                responseMsg.innerText = "Shukriya " + name + "! Aapka message mil gaya hai. Hum jald rabta karenge.";
            }

            alert("Success! Message sent for " + name);

            if (contactForm) contactForm.reset();
            
            if (submitBtn) {
                submitBtn.innerText = "Submit Inquiry";
                submitBtn.disabled = false;
            }
        }, 1500);
    });

    // doctors

    
}



// Function to Open Doctor Detail Pop-up
function openDrDetails(name, specialty, edu, dept, time) {
    document.getElementById('modal-dr-name').innerText = name;
    document.getElementById('modal-dr-specialty').innerText = specialty;
    document.getElementById('modal-dr-edu').innerText = edu;
    document.getElementById('modal-dr-dept').innerText = dept;
    document.getElementById('modal-dr-time').innerText = time;
    
    document.getElementById('drModal').style.display = 'block';
}

function closeDrModal() {
    document.getElementById('drModal').style.display = 'none';
}

// Search/Filter Function
function filterDoctors() {
    let filter = document.getElementById('dept-filter').value;
    let cards = document.getElementsByClassName('dr-card');

    for (let card of cards) {
        if (filter === 'all' || card.getAttribute('data-dept') === filter) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    let modal = document.getElementById('drModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// blog
// Hero Slider Functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slider img');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// Auto-slide every 5 seconds
setInterval(nextSlide, 5000);

// Read More Toggle
document.querySelectorAll('.read-more').forEach(button => {
    button.addEventListener('click', () => {
        const fullContent = button.nextElementSibling;
        if (fullContent.style.display === 'none') {
            fullContent.style.display = 'block';
            button.textContent = 'Read Less';
        } else {
            fullContent.style.display = 'none';
            button.textContent = 'Read More';
        }
    });
});

// splash screen
window.onload = function() {
    setTimeout(function() {
        // Splash screen ko hide karne k liye
        document.getElementById('splash-screen').style.display = 'none';
        
        // Main content ko show karne k liye
        document.getElementById('main-content').style.display = 'block';
    }, 3000); // 3000 ka matlab hai 3 seconds
// why chose us
    // Intersection Observer for Scroll Animation
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Delay adding the animation class
            setTimeout(() => {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                entry.target.style.transition = "all 0.6s ease-out";
            }, index * 150); // Staggered effect
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-card').forEach((card) => {
    observer.observe(card);
});
};

