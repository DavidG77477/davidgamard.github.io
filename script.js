// toggle icon navbar
let menulcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menulcon.onclick = () => {
    menulcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

// scroll sections
let sections = document.querySelectorAll('section');
let navlinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            //action navbar links
            navlinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });

    // sticky header
    let header = document.querySelector('header');

    header.classList.toggle('sticky', window,scrollY > 100);

// remove toggle icon and navbar when click navbar links (scroll)
menulcon.classList.remove('bx-x');
navbar.classList.remove('active');
}

// Make all project boxes clickable - redirect to GitHub
document.addEventListener('DOMContentLoaded', function() {
    const projectBoxes = document.querySelectorAll('.Projects-box');
    projectBoxes.forEach(box => {
        // Find the GitHub link inside the project box
        const githubLink = box.querySelector('a[href*="github.com"]');
        
        if (githubLink) {
            const githubUrl = githubLink.getAttribute('href');
            
            // Make the entire box clickable
            box.style.cursor = 'pointer';
            box.addEventListener('click', function(e) {
                // Don't trigger if clicking directly on the link icon
                if (e.target.closest('a')) {
                    return;
                }
                // Open GitHub repo in new tab
                window.open(githubUrl, '_blank');
            });
            
            // Add hover effect
            box.addEventListener('mouseenter', function() {
                box.style.transform = 'translateY(-5px)';
                box.style.transition = 'transform 0.3s ease';
            });
            
            box.addEventListener('mouseleave', function() {
                box.style.transform = 'translateY(0)';
            });
        }
    });
});

