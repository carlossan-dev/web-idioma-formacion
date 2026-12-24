(function () {
    'use strict';

    // 1. Año actualizado automáticamente
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    // 2. Menú móvil accesible
    var nav = document.getElementById('main-nav');
    var mobileBtn = document.getElementById('mobile-btn');
    var mobileMenu = document.getElementById('mobile-menu');
    var mobileLinks = document.querySelectorAll('.mobile-link');

    function setMenu(open) {
        if (!mobileBtn || !mobileMenu) return;
        mobileBtn.setAttribute('aria-expanded', String(open));
        mobileBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        mobileMenu.setAttribute('aria-hidden', String(!open));
        mobileMenu.classList.toggle('is-open', open);
    }

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', function () {
            setMenu(!mobileMenu.classList.contains('is-open'));
        });

        mobileLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                setMenu(false);
            });
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
                setMenu(false);
                mobileBtn.focus();
            }
        });

        document.addEventListener('click', function (event) {
            if (nav && mobileMenu.classList.contains('is-open') && !nav.contains(event.target)) {
                setMenu(false);
            }
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth >= 980) {
                setMenu(false);
            }
            onScroll();
        });
    }

    // 3. Acordeones minimalistas en tarjetas de Hebreo (mejora progresiva)
    var accordionTriggers = document.querySelectorAll('.accordion-trigger');
    if (accordionTriggers.length) {
        document.documentElement.classList.add('js-accordion');

        accordionTriggers.forEach(function (trigger) {
            var panelId = trigger.getAttribute('aria-controls');
            var panel = panelId ? document.getElementById(panelId) : null;
            var sign = trigger.querySelector('.accordion-sign');

            if (!panel) return;

            trigger.addEventListener('click', function () {
                var isExpanded = trigger.getAttribute('aria-expanded') === 'true';
                var nextState = !isExpanded;

                trigger.setAttribute('aria-expanded', String(nextState));
                panel.setAttribute('aria-hidden', String(!nextState));
                panel.classList.toggle('is-open', nextState);

                if (sign) {
                    sign.textContent = nextState ? '\u2212' : '+';
                }
            });
        });
    }

    // 4. Revelado progresivo seguro
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var revealEls = document.querySelectorAll('.reveal');
    var revealObserver = null;

    if (!prefersReduced && 'IntersectionObserver' in window && revealEls.length) {
        document.documentElement.classList.add('js-reveal');

        revealObserver = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: '0px 0px -28px 0px'
        });

        revealEls.forEach(function (el) {
            var rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.96) {
                el.classList.add('is-visible');
            } else {
                revealObserver.observe(el);
            }
        });
    }

    // 5. Estado compacto de la barra superior e indicador de sección activa
    var sections = document.querySelectorAll('main section[id]');
    var allTrackedLinks = document.querySelectorAll('.nav-links a[href^="#"], .mobile-menu a[href^="#"]');
    var backToTop = document.getElementById('back-to-top');
    var footer = document.querySelector('.site-footer');
    var lastFooterLift = -1;
    var backToTopThreshold = 450;

    function onScroll() {
        var y = window.scrollY || window.pageYOffset;

        if (nav) {
            nav.classList.toggle('is-scrolled', y > 36);
        }

        var activeId = sections.length ? sections[0].getAttribute('id') : '';
        var navHeight = nav ? nav.getBoundingClientRect().height : 72;
        var probe = y + navHeight + 80;
        var atBottom = (window.innerHeight + y) >= (document.documentElement.scrollHeight - 24);

        if (atBottom && sections.length) {
            activeId = sections[sections.length - 1].getAttribute('id');
        } else {
            sections.forEach(function (section) {
                var top = section.getBoundingClientRect().top + y;
                if (probe >= top) {
                    activeId = section.getAttribute('id');
                }
            });
        }

        allTrackedLinks.forEach(function (link) {
            var matches = link.getAttribute('href') === '#' + activeId;
            link.classList.toggle('is-active', matches);
            if (matches) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
        if (backToTop) {
            var showBackToTop = y > backToTopThreshold;

            if (!showBackToTop && document.activeElement === backToTop) {
                backToTop.blur();
            }

            backToTop.classList.toggle('is-visible', showBackToTop);
            backToTop.setAttribute('aria-hidden', String(!showBackToTop));

            if (showBackToTop) {
                backToTop.removeAttribute('tabindex');
            } else {
                backToTop.setAttribute('tabindex', '-1');
            }

            if (footer) {
                var footerOverlap = Math.max(0, Math.round(window.innerHeight - footer.getBoundingClientRect().top));
                if (footerOverlap !== lastFooterLift) {
                    lastFooterLift = footerOverlap;
                    backToTop.style.setProperty('--btt-footer-lift', footerOverlap + 'px');
                }
            }
        }
    }

    // 6. Pestañas accesibles en Trayectoria (WAI-ARIA APG + mejora progresiva)
    var tabContainers = document.querySelectorAll('[data-tabs]');
    if (tabContainers.length) {
        document.documentElement.classList.add('js-tabs');

        tabContainers.forEach(function (container) {
            var tabs = Array.prototype.slice.call(container.querySelectorAll('[role="tab"]'));
            if (!tabs.length) return;

            function activateTab(targetTab, moveFocus, updateLayout) {
                var activePanel = null;

                tabs.forEach(function (tab) {
                    var isSelected = tab === targetTab;
                    var panelId = tab.getAttribute('aria-controls');
                    var panel = panelId ? document.getElementById(panelId) : null;

                    tab.setAttribute('aria-selected', String(isSelected));
                    tab.setAttribute('tabindex', isSelected ? '0' : '-1');
                    tab.classList.toggle('is-active', isSelected);

                    if (panel) {
                        panel.hidden = !isSelected;
                        panel.classList.toggle('is-active', isSelected);

                        if (isSelected) {
                            activePanel = panel;
                            var pendingReveals = panel.querySelectorAll('.reveal:not(.is-visible)');
                            pendingReveals.forEach(function (el) {
                                el.classList.add('is-visible');
                                if (revealObserver) {
                                    revealObserver.unobserve(el);
                                }
                            });
                        }
                    }
                });

                if (moveFocus) {
                    targetTab.focus();
                }

                if (updateLayout) {
                    onScroll();

                    if (activePanel) {
                        var panelRect = activePanel.getBoundingClientRect();
                        var shouldScrollToPanel = window.innerWidth < 640 || panelRect.top > window.innerHeight * 0.75;

                        if (shouldScrollToPanel) {
                            var navHeight = nav ? nav.getBoundingClientRect().height : 72;
                            var targetTop = Math.max(0, Math.round(panelRect.top + (window.scrollY || window.pageYOffset) - navHeight - 16));

                            window.scrollTo({
                                top: targetTop,
                                behavior: prefersReduced ? 'auto' : 'smooth'
                            });
                        }
                    }
                }
            }

            var initialTab = tabs.find(function (tab) {
                return tab.getAttribute('aria-selected') === 'true';
            }) || tabs[0];

            activateTab(initialTab, false, false);

            tabs.forEach(function (tab, index) {
                tab.addEventListener('click', function () {
                    activateTab(tab, false, true);
                });

                tab.addEventListener('keydown', function (event) {
                    var nextIndex = null;

                    switch (event.key) {
                        case 'ArrowRight':
                            nextIndex = (index + 1) % tabs.length;
                            break;
                        case 'ArrowLeft':
                            nextIndex = (index - 1 + tabs.length) % tabs.length;
                            break;
                        case 'Home':
                            nextIndex = 0;
                            break;
                        case 'End':
                            nextIndex = tabs.length - 1;
                            break;
                        default:
                            return;
                    }

                    event.preventDefault();
                    activateTab(tabs[nextIndex], true, true);
                });
            });

            var nextButtons = container.querySelectorAll('.credentials-next-btn[data-next-tab]');
            nextButtons.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var nextTabId = btn.getAttribute('data-next-tab');
                    var nextTab = nextTabId ? document.getElementById(nextTabId) : null;
                    if (nextTab && tabs.indexOf(nextTab) !== -1) {
                        activateTab(nextTab, false, true);
                    }
                });
            });
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('load', onScroll);
    onScroll();

    // 7. Enlace directo de WhatsApp con contexto según el curso seleccionado y UX móvil
    var whatsappChannel = document.getElementById('whatsapp-channel');
    var whatsappLink = document.getElementById('whatsapp-link');
    var whatsappContext = document.getElementById('whatsapp-context');
    var whatsappContextText = document.getElementById('whatsapp-context-text');
    var whatsappReset = document.getElementById('whatsapp-reset');
    var courseLinks = document.querySelectorAll('.course-link[data-course]');
    var mobileContactTriggers = document.querySelectorAll('.mobile-link[href="#contacto"], .hero-actions a[href="#contacto"]');
    var defaultWhatsAppHref = whatsappLink ? whatsappLink.getAttribute('href') : '';
    var highlightTimer = null;

    function getDocumentTop(el) {
        var top = 0;
        var current = el;
        while (current) {
            top += current.offsetTop + (current.offsetParent ? current.offsetParent.clientTop : 0);
            current = current.offsetParent;
        }
        return top;
    }

    function scrollToWhatsAppOnMobile(event) {
        if (window.innerWidth >= 900 || !whatsappChannel) return false;

        event.preventDefault();

        var navHeight = nav ? nav.getBoundingClientRect().height : 72;
        var targetTop = Math.max(0, Math.round(getDocumentTop(whatsappChannel) - navHeight - 16));

        window.scrollTo({
            top: targetTop,
            behavior: prefersReduced ? 'auto' : 'smooth'
        });

        if (window.history && typeof window.history.replaceState === 'function') {
            try {
                window.history.replaceState(null, '', '#contacto');
            } catch (err) {
                // Ignorar restricciones de replaceState en esquemas locales (file://)
            }
        }

        return true;
    }

    if (mobileContactTriggers.length) {
        mobileContactTriggers.forEach(function (trigger) {
            trigger.addEventListener('click', function (event) {
                scrollToWhatsAppOnMobile(event);
            });
        });
    }

    if (whatsappLink && courseLinks.length) {
        courseLinks.forEach(function (link) {
            link.addEventListener('click', function (event) {
                var courseName = link.getAttribute('data-course');
                if (!courseName) return;

                var message = 'Hola, Carlos. Me interesa consultar horarios y disponibilidad para ' + courseName + '.';
                whatsappLink.setAttribute('href', 'https://wa.me/525530709738?text=' + encodeURIComponent(message));

                if (whatsappContext && whatsappContextText) {
                    whatsappContextText.textContent = 'Mensaje preparado para: ' + courseName;
                    whatsappContext.hidden = false;
                }

                var isMobileStacked = scrollToWhatsAppOnMobile(event);

                if (whatsappChannel && !prefersReduced) {
                    whatsappChannel.classList.remove('is-highlighted');
                    void whatsappChannel.offsetWidth;
                    whatsappChannel.classList.add('is-highlighted');
                    clearTimeout(highlightTimer);
                    highlightTimer = setTimeout(function () {
                        whatsappChannel.classList.remove('is-highlighted');
                    }, isMobileStacked ? 2400 : 1800);
                }
            });
        });

        if (whatsappReset) {
            whatsappReset.addEventListener('click', function () {
                whatsappLink.setAttribute('href', defaultWhatsAppHref);
                if (whatsappContext && whatsappContextText) {
                    whatsappContext.hidden = true;
                    whatsappContextText.textContent = '';
                }
                whatsappLink.focus();
            });
        }
    }
})();