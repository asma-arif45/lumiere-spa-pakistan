document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu
    const mobileMenu = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu?.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255,255,255,0.98)';
        } else {
            navbar.style.background = 'rgba(255,255,255,0.95)';
        }
    });

    // Active nav link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || 
            (currentPage === 'index.html' && href === 'index.html#home') ||
            (currentPage === 'services.html' && href === 'services.html')) {
            link.classList.add('active');
        }
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // Fade in animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.service-card, .section-title, .about-image, .category-card, .stat-item').forEach(el => {
        observer.observe(el);
    });

    // Form submission
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you! Your request has been submitted. We will contact you soon! ✨');
            this.reset();
        });
    });

    // ========================================
    // SERVICES PAGE - CATEGORY TABS FUNCTIONALITY
    // ========================================
    const categoryCards = document.querySelectorAll('.category-card');
    const servicesList = document.getElementById('servicesList');
    
    if (categoryCards.length > 0 && servicesList) {
        // Category click handler
        categoryCards.forEach(card => {
            card.addEventListener('click', () => {
                // Remove active class from all cards
                categoryCards.forEach(c => c.classList.remove('active'));
                // Add active class to clicked card
                card.classList.add('active');
                
                const category = card.dataset.category;
                loadServices(category);
            });
        });
        
        // Load services data
        function loadServices(category) {
            const services = {
                facial: [
                    {
                        name: 'Signature Glow Facial', 
                        price: '₹4,500', 
                        duration: '75 mins', 
                        desc: 'Organic deep cleansing with rose extracts for radiant glow',
                        image: 'https://images.unsplash.com/photo-1610694518409-56f3f1229ba6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    },
                    {
                        name: '24K Gold Radiance', 
                        price: '₹6,500', 
                        duration: '90 mins', 
                        desc: 'Luxury gold infusion therapy',
                        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    },
                    {
                        name: 'HydraFacial MD', 
                        price: '₹5,800', 
                        duration: '60 mins', 
                        desc: 'Advanced medical-grade hydration',
                        image: 'https://images.unsplash.com/photo-1621507860434-3890d1e73217?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    },
                    {
                        name: 'Diamond Peel', 
                        price: '₹7,200', 
                        duration: '80 mins', 
                        desc: 'Microdermabrasion with diamond tips',
                        image: 'https://images.unsplash.com/photo-1556228573-3b6b5d7a91f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    }
                ],
                massage: [
                    {
                        name: 'Swedish Relaxation', 
                        price: '₹6,000', 
                        duration: '90 mins', 
                        desc: 'Classic full body relaxation massage',
                        image: 'https://images.unsplash.com/photo-1541781774459-086c708d3f1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    },
                    {
                        name: 'Deep Tissue Therapy', 
                        price: '₹7,500', 
                        duration: '90 mins', 
                        desc: 'Targeted muscle pain relief',
                        image: 'https://images.unsplash.com/photo-1556228573-3b6b5d7a91f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    },
                    {
                        name: 'Aromatherapy Bliss', 
                        price: '₹6,800', 
                        duration: '75 mins', 
                        desc: 'Essential oils therapeutic massage',
                        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    },
                    {
                        name: 'Hot Stone Therapy', 
                        price: '₹8,200', 
                        duration: '90 mins', 
                        desc: 'Heated stones for deep relaxation',
                        image: 'https://images.unsplash.com/photo-1574169208507-84376144848b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    }
                ],
                body: [
                    {
                        name: 'Crystal Pedicure', 
                        price: '₹2,800', 
                        duration: '60 mins', 
                        desc: 'Swarovski crystal infused treatment',
                        image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c119401?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    },
                    {
                        name: 'Royal Manicure', 
                        price: '₹2,200', 
                        duration: '45 mins', 
                        desc: 'Premium nail care with paraffin',
                        image: 'https://images.unsplash.com/photo-1615484478152-55b117e41a47?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    },
                    {
                        name: 'Body Polish Ritual', 
                        price: '₹4,200', 
                        duration: '60 mins', 
                        desc: 'Exfoliation with champagne scrub',
                        image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    },
                    {
                        name: 'Detox Body Wrap', 
                        price: '₹5,500', 
                        duration: '75 mins', 
                        desc: 'Slimming seaweed body wrap',
                        image: 'https://images.unsplash.com/photo-1574169208507-84376144848b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    }
                ],
                packages: [
                    {
                        name: 'Royal Indulgence', 
                        price: '₹22,000', 
                        duration: 'Full Day', 
                        desc: 'Complete spa transformation experience',
                        image: 'https://images.unsplash.com/photo-1519494026892-80bbdcd6d449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    },
                    {
                        name: 'Glow Package', 
                        price: '₹9,500', 
                        duration: '2.5 Hours', 
                        desc: 'Facial + Massage + Manicure',
                        image: 'https://images.unsplash.com/photo-1578632357504-384a118fb7e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    },
                    {
                        name: 'Couples Paradise', 
                        price: '₹18,000', 
                        duration: '3 Hours', 
                        desc: 'Romantic spa experience for two',
                        image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    },
                    {
                        name: 'Weekend Escape', 
                        price: '₹15,000', 
                        duration: '4 Hours', 
                        desc: 'Ultimate relaxation package',
                        image: 'https://images.unsplash.com/photo-1519494026892-80bbdcd6d449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                    }
                ]
            };
            
            // Generate services HTML
            const categoryServices = services[category] || [];
            servicesList.innerHTML = categoryServices.map(service => `
                <div class="service-card fade-in">
                    ${service.image ? `<img src="${service.image}" alt="${service.name}" class="service-image">` : ''}
                    <div class="service-icon"><i class="fas fa-spa"></i></div>
                    <h3>${service.name}</h3>
                    <p>${service.desc}</p>
                    <div style="font-size: 1.1rem; color: #666; margin: 1rem 0;">${service.duration}</div>
                    <div class="price">${service.price}</div>
                    <a href="booking.html" class="btn btn-primary" style="margin-top: 1.5rem; width: 100%;">Book Now</a>
                </div>
            `).join('');
            
            // Re-observe new service cards for animations
            document.querySelectorAll('.service-card').forEach(el => {
                observer.observe(el);
            });
        }
        
        // Load default category (facial)
        loadServices('facial');
    }

    // Booking slots functionality
    document.querySelectorAll('.slot-btn').forEach(slot => {
        slot.addEventListener('click', () => {
            document.querySelectorAll('.slot-btn').forEach(s => s.classList.remove('selected'));
            slot.classList.add('selected');
        });
    });

    // Navbar shrink on scroll for better mobile experience
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.padding = '0.5rem 0';
        } else {
            navbar.style.padding = '1rem 0';
        }
    });
});



























const services = {
   facial: [
    // FACE MASSAGE CLOSEUPS
    {name: 'Facial Massage', price: '$45', duration: '75 mins', desc: 'Deep face massage', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031e?w=800&q=80'}, 
    {name: 'Lymphatic Drainage', price: '$65', duration: '90 mins', desc: 'Face contouring massage', image: 'https://images.unsplash.com/photo-1554644664-b48b3e1f2e3a?w=800&q=80'},
    {name: 'Gua Sha Facial', price: '$58', duration: '60 mins', desc: 'Jade stone face massage', image: 'https://images.unsplash.com/photo-1615549183171-323fa2fc16ea?w=800&q=80'},
    {name: 'Acupressure Face', price: '$72', duration: '80 mins', desc: 'Pressure point massage', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80'},
    
    // FACIAL TREATMENTS
    {name: 'HydraFacial Massage', price: '$55', duration: '70 mins', desc: 'Wet facial massage', image: 'https://images.unsplash.com/photo-1610694518409-56f3f1229ba6?w=800&q=80'},
    {name: 'Oxygen Facial', price: '$42', duration: '60 mins', desc: 'Face oxygen massage', image: 'https://images.unsplash.com/photo-1578632357504-384a118fb7e4?w=800&q=80'}
],
    massage: [
        {name: 'Swedish', price: '$60', duration: '90 mins', desc: 'Relaxation', image: 'https://images.unsplash.com/photo-1541781774459-086c708d3f1f?w=800&q=80'},
        {name: 'Deep Tissue', price: '$75', duration: '90 mins', desc: 'Muscle relief', image: 'https://images.unsplash.com/photo-1556228573-3b6b5d7a91f8?w=800&q=80'},
        {name: 'Aromatherapy', price: '$68', duration: '75 mins', desc: 'Oils massage', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80'},
        {name: 'Hot Stone', price: '$82', duration: '90 mins', desc: 'Stone therapy', image: 'https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&q=80'},
        {name: 'Thai Massage', price: '$70', duration: '80 mins', desc: 'Stretching', image: 'https://images.unsplash.com/photo-1582286893511-618e23f2be0b?w=800&q=80'}
    ],
    body: [
        {name: 'Crystal Pedicure', price: '$28', duration: '60 mins', desc: 'Foot care', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c119401?w=800&q=80'},
        {name: 'Royal Manicure', price: '$22', duration: '45 mins', desc: 'Nail care', image: 'https://images.unsplash.com/photo-1615484478152-55b117e41a47?w=800&q=80'},
        {name: 'Body Polish', price: '$42', duration: '60 mins', desc: 'Scrub', image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55a?w=800&q=80'},
        {name: 'Detox Wrap', price: '$55', duration: '75 mins', desc: 'Slimming', image: 'https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&q=80'},
        {name: 'Chocolate Wrap', price: '$48', duration: '60 mins', desc: 'Moisturizing', image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&q=80'}
    ],
    packages: [
        {name: 'Royal Package', price: '$220', duration: 'Full Day', desc: 'Complete spa', image: 'https://images.unsplash.com/photo-1519494026892-80bbdcd6d449?w=800&q=80'},
        {name: 'Glow Package', price: '$95', duration: '2.5 Hours', desc: 'Facial+Massage', image: 'https://images.unsplash.com/photo-1578632357504-384a118fb7e4?w=800&q=80'},
        {name: 'Couples Spa', price: '$180', duration: '3 Hours', desc: 'For couples', image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80'},
        {name: 'Bridal Package', price: '$250', duration: '5 Hours', desc: 'Wedding prep', image: 'https://images.unsplash.com/photo-1519494026892-80bbdcd6d449?w=800&q=80'}
    ]
};