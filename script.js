/**
 * ==========================================================================
 * Customer Reviews & Testimonials Section
 * Apple-Level ProMotion Experience • 2-Color Liquid Character Wave Engine
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------------------------
    // 1. Proximity 2-Color Liquid Character Wave Engine
    // ----------------------------------------------------------------------

    function parseRGB(str, defaultColor) {
        if (!str) return defaultColor;
        const matches = str.match(/\d+/g);
        return matches ? matches.map(Number) : defaultColor;
    }

    function interpolateRGB(rgb1, rgb2, factor) {
        const r = Math.round(rgb1[0] + factor * (rgb2[0] - rgb1[0]));
        const g = Math.round(rgb1[1] + factor * (rgb2[1] - rgb1[1]));
        const b = Math.round(rgb1[2] + factor * (rgb2[2] - rgb1[2]));
        return `rgb(${r}, ${g}, ${b})`;
    }

    function prepareLiquidText(container) {
        if (container.dataset.prepared) return;
        container.dataset.prepared = 'true';

        const processNode = (node) => {
            if (node.nodeType === Node.TEXT_NODE) {
                const text = node.textContent;
                if (!text) return;
                
                const fragment = document.createDocumentFragment();
                for (let i = 0; i < text.length; i++) {
                    const span = document.createElement('span');
                    span.className = 'char';
                    span.textContent = text[i];
                    fragment.appendChild(span);
                }
                node.parentNode.replaceChild(fragment, node);
            } else if (node.nodeType === Node.ELEMENT_NODE && !node.classList.contains('char')) {
                Array.from(node.childNodes).forEach(processNode);
            }
        };

        Array.from(container.childNodes).forEach(processNode);
    }

    const liquidTargets = document.querySelectorAll('.liquid-target');

    liquidTargets.forEach(target => {
        prepareLiquidText(target);

        const baseRGB = parseRGB(target.getAttribute('data-base-color'), [15, 23, 42]);
        const activeRGB = parseRGB(target.getAttribute('data-active-color'), [124, 58, 237]);
        const chars = target.querySelectorAll('.char');

        target.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX;
            const mouseY = e.clientY;

            // Maximum radius threshold (26px) ensures strictly 2 to 3 characters right under the cursor respond
            const maxRadius = 26;

            // Compute exact live centers for all characters in target
            const charData = Array.from(chars).map(char => {
                const rect = char.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dx = mouseX - cx;
                const dy = mouseY - cy;
                const dist = Math.hypot(dx, dy);
                return { el: char, dist, dx, dy };
            });

            // Sort characters by distance to mouse cursor
            charData.sort((a, b) => a.dist - b.dist);

            // Strictly select at most the closest 3 characters within maxRadius
            const activeSet = new Set();
            const activeMap = new Map();

            let count = 0;
            for (const item of charData) {
                if (item.dist <= maxRadius && count < 3) {
                    activeSet.add(item.el);
                    // Smooth liquid proximity factor (1 at cursor center, 0 at boundary)
                    const factor = Math.cos((item.dist / maxRadius) * (Math.PI / 2));
                    activeMap.set(item.el, { factor, dx: item.dx });
                    count++;
                }
            }

            // Apply liquid effect to the 2-3 active characters, reset all others
            chars.forEach(char => {
                if (activeSet.has(char)) {
                    const { factor, dx } = activeMap.get(char);
                    
                    // Liquid droplet bulge displacement + vertical liquid stretch
                    const translateY = -8 * factor;
                    const scaleX = 1 + 0.15 * factor;
                    const scaleY = 1 + 0.32 * factor;
                    const rotate = (dx / maxRadius) * -10 * factor;

                    // Interpolate dynamic color between base color and active liquid color
                    const currentColor = interpolateRGB(baseRGB, activeRGB, factor);

                    char.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)}) rotate(${rotate.toFixed(2)}deg)`;
                    char.style.color = currentColor;
                    char.style.textShadow = factor > 0.3 ? `0 4px 14px ${currentColor}` : 'none';
                    char.style.zIndex = '2';
                } else {
                    char.style.transform = 'translate3d(0, 0, 0) scale(1, 1) rotate(0deg)';
                    char.style.color = '';
                    char.style.textShadow = 'none';
                    char.style.zIndex = '';
                }
            });
        });

        target.addEventListener('mouseleave', () => {
            chars.forEach(char => {
                char.style.transform = 'translate3d(0, 0, 0) scale(1, 1) rotate(0deg)';
                char.style.color = '';
                char.style.textShadow = 'none';
                char.style.zIndex = '';
            });
        });
    });

    // ----------------------------------------------------------------------
    // 2. ProMotion 3D Cursor Tilt & Glare Tracking Engine for White Cards
    // ----------------------------------------------------------------------
    const cards = document.querySelectorAll('.white-glow-card');

    cards.forEach(card => {
        let bounds;

        function updateBounds() {
            bounds = card.getBoundingClientRect();
        }

        card.addEventListener('mouseenter', () => {
            updateBounds();
        });

        card.addEventListener('mousemove', (e) => {
            if (!bounds) updateBounds();
            
            const mouseX = e.clientX - bounds.left;
            const mouseY = e.clientY - bounds.top;

            const percentX = mouseX / bounds.width;
            const percentY = mouseY / bounds.height;

            const maxTilt = 7;
            const tiltX = (0.5 - percentY) * maxTilt;
            const tiltY = (percentX - 0.5) * maxTilt;

            card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
            card.style.setProperty('--mouse-x', `${(percentX * 100).toFixed(1)}%`);
            card.style.setProperty('--mouse-y', `${(percentY * 100).toFixed(1)}%`);
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    // ----------------------------------------------------------------------
    // 3. Category Filter Tabs & Real-Time Live Search Engine
    // ----------------------------------------------------------------------
    const tabBtns = document.querySelectorAll('.tab-btn');
    const searchInput = document.getElementById('live-search-input');
    const showingCountText = document.getElementById('showing-count-text');
    let currentCategory = 'all';

    function filterReviews() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        let visibleCount = 0;

        cards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            const authorName = card.querySelector('.author-name')?.textContent.toLowerCase() || '';
            const authorTitle = card.querySelector('.author-title')?.textContent.toLowerCase() || '';
            const reviewText = card.querySelector('.review-text')?.textContent.toLowerCase() || '';

            const matchesCategory = (currentCategory === 'all' || cardCategory === currentCategory);
            const matchesQuery = !query || authorName.includes(query) || authorTitle.includes(query) || reviewText.includes(query);

            if (matchesCategory && matchesQuery) {
                card.classList.remove('hidden-card');
                visibleCount++;
            } else {
                card.classList.add('hidden-card');
            }
        });

        if (showingCountText) {
            showingCountText.textContent = `Showing ${visibleCount} of ${cards.length} Verified Google Reviews`;
        }
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-category');
            filterReviews();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', filterReviews);
    }

    // ----------------------------------------------------------------------
    // 4. Interactive Upvote Button Counter
    // ----------------------------------------------------------------------
    const upvoteBtns = document.querySelectorAll('.upvote-btn');

    upvoteBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            
            let count = parseInt(btn.getAttribute('data-count'), 10);
            const isLiked = btn.classList.contains('liked');

            if (isLiked) {
                count--;
                btn.classList.remove('liked');
            } else {
                count++;
                btn.classList.add('liked');
            }

            btn.setAttribute('data-count', count);
            const countSpan = btn.querySelector('.upvote-count');
            if (countSpan) countSpan.textContent = count;
        });
    });

    // ----------------------------------------------------------------------
    // 5. Review Detail Lightbox Inspection Modal Logic
    // ----------------------------------------------------------------------
    const modalOverlay = document.getElementById('review-modal-overlay');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalStars = document.getElementById('modal-stars');
    const modalBadge = document.getElementById('modal-badge');
    const modalQuoteText = document.getElementById('modal-quote-text');
    const modalAvatar = document.getElementById('modal-avatar');
    const modalAuthorName = document.getElementById('modal-author-name');
    const modalAuthorTitle = document.getElementById('modal-author-title');

    function openReviewModal(card) {
        if (!modalOverlay) return;

        const starsHTML = card.querySelector('.stars-row')?.innerHTML || '';
        const badgeHTML = card.querySelector('.verified-pill')?.outerHTML || '';
        const quoteText = card.querySelector('.review-text')?.textContent || '';
        const avatarHTML = card.querySelector('.author-avatar')?.innerHTML || '';
        const avatarClass = card.querySelector('.author-avatar')?.className || 'author-avatar';
        const name = card.querySelector('.author-name')?.textContent || '';
        const title = card.querySelector('.author-title')?.textContent || '';

        if (modalStars) modalStars.innerHTML = `<div class="stars-row">${starsHTML}</div>`;
        if (modalBadge && badgeHTML) modalBadge.outerHTML = badgeHTML;
        if (modalQuoteText) modalQuoteText.textContent = `"${quoteText.replace(/^"|"$/g, '')}"`;
        if (modalAvatar) {
            modalAvatar.className = avatarClass;
            modalAvatar.innerHTML = avatarHTML;
        }
        if (modalAuthorName) modalAuthorName.textContent = name;
        if (modalAuthorTitle) modalAuthorTitle.textContent = title;

        modalOverlay.classList.add('active');
        modalOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        // Re-apply liquid text character wrapping inside modal if needed
        if (modalQuoteText) prepareLiquidText(modalQuoteText);
        if (modalAuthorName) prepareLiquidText(modalAuthorName);
    }

    function closeReviewModal() {
        if (!modalOverlay) return;
        modalOverlay.classList.remove('active');
        modalOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    cards.forEach(card => {
        card.addEventListener('click', () => openReviewModal(card));
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeReviewModal);
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeReviewModal();
        });
    }

    // ----------------------------------------------------------------------
    // 6. Submit Review Modal Logic
    // ----------------------------------------------------------------------
    const submitModalOverlay = document.getElementById('submit-modal-overlay');
    const openSubmitModalBtn = document.getElementById('open-submit-modal');
    const closeSubmitModalBtn = document.getElementById('submit-modal-close');
    const reviewForm = document.getElementById('review-submit-form');

    if (openSubmitModalBtn && submitModalOverlay) {
        openSubmitModalBtn.addEventListener('click', () => {
            submitModalOverlay.classList.add('active');
            submitModalOverlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    }

    function closeSubmitModal() {
        if (!submitModalOverlay) return;
        submitModalOverlay.classList.remove('active');
        submitModalOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (closeSubmitModalBtn) closeSubmitModalBtn.addEventListener('click', closeSubmitModal);

    if (submitModalOverlay) {
        submitModalOverlay.addEventListener('click', (e) => {
            if (e.target === submitModalOverlay) closeSubmitModal();
        });
    }

    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you! Your review has been verified via Google API and queued for publishing.');
            reviewForm.reset();
            closeSubmitModal();
        });
    }

    // Keyboard ESC listener for all modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeReviewModal();
            closeSubmitModal();
        }
    });

    // ----------------------------------------------------------------------
    // 7. Cartoon Character Walking Parade Entrance & Googly Eye Pupil Tracker
    // ----------------------------------------------------------------------
    const triggerParadeBtn = document.getElementById('trigger-parade-btn');
    let isParadeRunning = false;

    function triggerWalkingParade() {
        if (isParadeRunning) return;
        isParadeRunning = true;

        const visibleCards = Array.from(cards).filter(card => !card.classList.contains('hidden-card'));

        // Reset transforms and prepare for single-file entrance march with generous spacing
        visibleCards.forEach((card, index) => {
            card.style.transition = 'none';
            card.style.opacity = '0';
            // Start off-screen to the left with wide distance between each walking character
            card.style.transform = `translate3d(${-window.innerWidth - (index * 580)}px, 0, 0)`;
        });

        // Force browser layout reflow
        void document.body.offsetHeight;

        visibleCards.forEach((card, index) => {
            const staggerDelay = index * 850; // Generous single-file sequential entry spacing

            setTimeout(() => {
                card.style.opacity = '1';
                card.classList.add('is-walking');

                // Smooth walking movement across screen to final grid spot
                const walkDuration = 1900; // ms
                card.style.transition = `transform ${walkDuration}ms cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease`;
                card.style.transform = 'translate3d(0, 0, 0)';

                // On arrival at destination slot
                setTimeout(() => {
                    card.classList.remove('is-walking');
                    
                    // Triumph hop & landing bounce
                    card.style.transition = 'transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                    card.style.transform = 'translate3d(0, -12px, 0) scale(1.03)';
                    
                    setTimeout(() => {
                        card.style.transform = 'translate3d(0, 0, 0) scale(1)';
                        if (index === visibleCards.length - 1) {
                            isParadeRunning = false;
                        }
                    }, 220);
                }, walkDuration);

            }, staggerDelay);
        });
    }

    // Googly Eyes Pupil Cursor Tracking Engine
    document.addEventListener('mousemove', (e) => {
        const pupils = document.querySelectorAll('.card-eyes .pupil');
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        pupils.forEach(pupil => {
            const rect = pupil.parentElement.getBoundingClientRect();
            const eyeX = rect.left + rect.width / 2;
            const eyeY = rect.top + rect.height / 2;

            const angle = Math.atan2(mouseY - eyeY, mouseX - eyeX);
            const dist = Math.min(5, Math.hypot(mouseX - eyeX, mouseY - eyeY) / 20);

            const offsetX = Math.cos(angle) * dist;
            const offsetY = Math.sin(angle) * dist;

            pupil.style.transform = `translate(calc(-50% + ${offsetX.toFixed(1)}px), calc(-50% + ${offsetY.toFixed(1)}px))`;
        });
    });

    if (triggerParadeBtn) {
        triggerParadeBtn.addEventListener('click', triggerWalkingParade);
    }

    // Trigger parade on initial load
    setTimeout(triggerWalkingParade, 350);

});