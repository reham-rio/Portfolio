document.addEventListener('DOMContentLoaded', () => {
    const html = document.documentElement;
    const body = document.body;
    const themeToggleButton = document.getElementById('theme-toggle-button');
    const settingsToggleButton = document.getElementById('settings-toggle');
    const settingsSidebar = document.getElementById('settings-sidebar');
    const closeSettingsButton = document.getElementById('close-settings');
    const fontButtons = Array.from(document.querySelectorAll('.font-option'));
    const themeColorsGrid = document.getElementById('theme-colors-grid');
    const resetSettingsButton = document.getElementById('reset-settings');
    const scrollToTopButton = document.getElementById('scroll-to-top');
    const portfolioFilters = Array.from(document.querySelectorAll('.portfolio-filter'));
    const portfolioItems = Array.from(document.querySelectorAll('.portfolio-item'));

    const paletteOptions = [
        {
            name: 'إفتراضي',
            primary: '#6366f1',
            secondary: '#8b5cf6',
            accent: '#a855f7',
        },
        {
            name: 'زمردي',
            primary: '#10b981',
            secondary: '#14b8a6',
            accent: '#22d3ee',
        },
        {
            name: 'وردي',
            primary: '#ec4899',
            secondary: '#f97316',
            accent: '#facc15',
        },
        {
            name: 'أزرق',
            primary: '#2563eb',
            secondary: '#0ea5e9',
            accent: '#8b5cf6',
        },
    ];

    const defaultTheme = 'dark';
    const defaultFont = 'tajawal';
    const defaultPaletteName = paletteOptions[0].name;

    const savedTheme = localStorage.getItem('portfolioTheme');
    const savedFont = localStorage.getItem('portfolioFont');
    const savedPalette = localStorage.getItem('portfolioColorPalette');
    const currentPaletteName = paletteOptions.some((option) => option.name === savedPalette)
        ? savedPalette
        : defaultPaletteName;

    const applyTheme = (theme) => {
        if (theme === 'dark') {
            html.classList.add('dark');
            themeToggleButton?.setAttribute('aria-pressed', 'true');
        } else {
            html.classList.remove('dark');
            themeToggleButton?.setAttribute('aria-pressed', 'false');
        }
    };

    const applyFont = (font) => {
        body.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
        body.classList.add(`font-${font}`);

        fontButtons.forEach((button) => {
            const isActive = button.dataset.font === font;
            button.classList.toggle('active', isActive);
            button.setAttribute('aria-checked', String(isActive));
        });
    };

    const applyColorPalette = (paletteName) => {
        const selected = paletteOptions.find((option) => option.name === paletteName) || paletteOptions[0];

        html.style.setProperty('--color-primary', selected.primary);
        html.style.setProperty('--color-secondary', selected.secondary);
        html.style.setProperty('--color-accent', selected.accent);

        if (!themeColorsGrid) {
            return;
        }

        themeColorsGrid.querySelectorAll('button').forEach((button) => {
            button.classList.toggle('ring-2', button.dataset.theme === selected.name);
            button.classList.toggle('border-primary', button.dataset.theme === selected.name);
            button.classList.toggle('border-slate-200', button.dataset.theme !== selected.name);
        });
    };

    const resetSettings = () => {
        localStorage.removeItem('portfolioTheme');
        localStorage.removeItem('portfolioFont');
        localStorage.removeItem('portfolioColorPalette');

        applyTheme(defaultTheme);
        applyFont(defaultFont);
        applyColorPalette(defaultPaletteName);
    };

    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        applyTheme(defaultTheme);
    }

    if (savedFont) {
        applyFont(savedFont);
    } else {
        applyFont(defaultFont);
    }

    applyColorPalette(savedPalette || defaultPaletteName);

    themeToggleButton?.addEventListener('click', () => {
        const isDark = html.classList.toggle('dark');
        const theme = isDark ? 'dark' : 'light';
        themeToggleButton.setAttribute('aria-pressed', String(isDark));
        localStorage.setItem('portfolioTheme', theme);
    });

    settingsToggleButton?.addEventListener('click', () => {
        settingsSidebar?.classList.remove('translate-x-full');
        settingsSidebar?.setAttribute('aria-hidden', 'false');
        settingsToggleButton?.setAttribute('aria-expanded', 'true');
    });

    closeSettingsButton?.addEventListener('click', () => {
        settingsSidebar?.classList.add('translate-x-full');
        settingsSidebar?.setAttribute('aria-hidden', 'true');
        settingsToggleButton?.setAttribute('aria-expanded', 'false');
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && settingsSidebar && !settingsSidebar.classList.contains('translate-x-full')) {
            closeSettingsButton?.click();
        }
    });

    fontButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const font = button.dataset.font;
            if (!font) {
                return;
            }

            applyFont(font);
            localStorage.setItem('portfolioFont', font);
        });
    });

    if (themeColorsGrid) {
        paletteOptions.forEach((option) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.theme = option.name;
            button.className =
                'group w-full rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all duration-300';

            button.innerHTML = `
        <div class="flex h-16 w-full">
          <span class="flex-1" style="background:${option.primary}"></span>
          <span class="flex-1" style="background:${option.secondary}"></span>
          <span class="flex-1" style="background:${option.accent}"></span>
        </div>
        <p class="mt-2 text-center text-xs text-slate-600 dark:text-slate-300">${option.name}</p>
      `;

            button.addEventListener('click', () => {
                applyColorPalette(option.name);
                localStorage.setItem('portfolioColorPalette', option.name);
            });

            const isSelected = option.name === currentPaletteName;
            if (isSelected) {
                button.classList.add('ring-2', 'border-primary');
                button.classList.remove('border-slate-200');
            }

            themeColorsGrid.appendChild(button);
        });
    }

    resetSettingsButton?.addEventListener('click', () => {
        resetSettings();
    });

    window.addEventListener('scroll', () => {
        if (!scrollToTopButton) return;

        const showButton = window.scrollY > 400;
        scrollToTopButton.classList.toggle('opacity-0', !showButton);
        scrollToTopButton.classList.toggle('invisible', !showButton);
    });

    scrollToTopButton?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    portfolioFilters.forEach((button) => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            if (!filter) return;

            portfolioFilters.forEach((btn) => {
                const isActive = btn === button;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-pressed', String(isActive));
            });

            portfolioItems.forEach((item) => {
                const category = item.dataset.category;
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
});
