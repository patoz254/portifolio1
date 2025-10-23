 
       
          document.querySelectorAll('.name').forEach(el => {
            el.innerHTML = el.textContent.split('').map(
              (letter, i) => `<span style="animation-delay:${i * 0.1}s">${letter}</span>`
            ).join('');
          });
                      
                      
          const menuToggle = document.getElementById('menuToggle');
          const navLinks = document.getElementById('navLinks');

          // Toggle the menu when clicking hamburger
          menuToggle.addEventListener('click', (e) => {
          e.stopPropagation(); // Prevent this click from closing it immediately
          navLinks.classList.toggle('active');
          });

          // Close menu when clicking outside
          document.addEventListener('click', (e) => {
          if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
              navLinks.classList.remove('active');
          }
          });

          // Optional: close menu when clicking a nav link
          document.querySelectorAll('.nav a').forEach(link => {
          link.addEventListener('click', () => {
              navLinks.classList.remove('active');
          });
          });


            document.querySelectorAll('.read-more-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const parent = btn.parentElement;
                const moreText = parent.querySelector('.more-text');
                moreText.classList.toggle('show');
                btn.textContent = moreText.classList.contains('show') ? 'Read Less' : 'Read More';
            });
            });

                        
            const projects = document.querySelectorAll('.project');
            const onScroll = () => {
                projects.forEach(project => {
                const rect = project.getBoundingClientRect();
                if (rect.top < window.innerHeight - 50) {
                    project.classList.add('visible');
                }
                });
            };
            window.addEventListener('scroll', onScroll);
            // initial trigger
            onScroll();





         