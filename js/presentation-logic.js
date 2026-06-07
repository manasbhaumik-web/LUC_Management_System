/**
 * LUC Enterprise - Presentation Logic
 * Handles global UI feedback, toasts, and dynamic page updates.
 */

const LUC_UI = (() => {

    // Toast Notification System
    const createToastContainer = () => {
        if (document.getElementById('luc-toast-container')) return document.getElementById('luc-toast-container');

        const container = document.createElement('div');
        container.id = 'luc-toast-container';
        container.className = 'fixed bottom-8 right-8 z-[9999] flex flex-col gap-3 pointer-events-none';
        document.body.appendChild(container);
        return container;
    };

    const showToast = (message, type = 'success') => {
        const container = createToastContainer();
        const toast = document.createElement('div');

        const colors = {
            success: 'bg-emerald-600 border-emerald-500',
            error: 'bg-red-600 border-red-500',
            info: 'bg-blue-600 border-blue-500',
            warning: 'bg-amber-500 border-amber-400'
        };

        const icon = {
            success: 'check-circle',
            error: 'alert-circle',
            info: 'info',
            warning: 'alert-triangle'
        };

        toast.className = `${colors[type]} text-white border px-6 py-4 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.2)] flex items-center gap-4 animate-slide-in pointer-events-auto min-w-[320px] transition-all duration-300 transform translate-x-full opacity-0`;

        toast.innerHTML = `
            <i data-lucide="${icon[type]}" class="w-5 h-5 flex-shrink-0"></i>
            <div class="flex-1">
                <p class="text-xs font-bold uppercase tracking-widest opacity-70 leading-none mb-1">${type}</p>
                <p class="text-sm font-bold tracking-tight">${message}</p>
            </div>
            <button class="ml-2 hover:opacity-50 transition-opacity">
                <i data-lucide="x" class="w-4 h-4"></i>
            </button>
        `;

        container.appendChild(toast);
        if (window.lucide) window.lucide.createIcons();

        // Trigger animation
        requestAnimationFrame(() => {
            toast.classList.remove('translate-x-full', 'opacity-0');
            toast.classList.add('translate-x-0', 'opacity-100');
        });

        const close = () => {
            toast.classList.add('translate-x-full', 'opacity-0');
            setTimeout(() => toast.remove(), 300);
        };

        toast.querySelector('button').onclick = close;
        setTimeout(close, 4000);
    };

    // Presentation Mode HUD
    /* 
    const showPresentationStatus = () => {
        const hud = document.createElement('div');
        hud.className = 'fixed top-4 left-1/2 -translate-x-1/2 z-[1000] bg-slate-900/90 text-white px-4 py-1.5 rounded-full border border-white/20 shadow-2xl flex items-center gap-3 backdrop-blur-md pointer-events-none';
        hud.innerHTML = `
            <div class="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.5)]"></div>
            <span class="text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">Demo Persistent Mode Active</span>
            <div class="h-3 w-px bg-white/20"></div>
            <span class="text-[9px] font-bold text-slate-400">SESSION PERSISTENCE ENABLED</span>
        `;
        document.body.appendChild(hud);
    };
    */

    // Form Interceptor
    const initForms = () => {
        document.querySelectorAll('form').forEach(form => {
            form.onsubmit = (e) => {
                e.preventDefault();
                const formData = new FormData(form);
                const data = Object.fromEntries(formData.entries());

                // Simulate processing
                const submitBtn = form.querySelector('[type="submit"]');
                const originalContent = submitBtn ? submitBtn.innerHTML : '';

                if (submitBtn) {
                    submitBtn.classList.add('opacity-50', 'pointer-events-none');
                    submitBtn.innerHTML = '<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i> PROCESSING...';
                    if (window.lucide) window.lucide.createIcons();
                }

                setTimeout(() => {
                    showToast('Transaction processed successfully and replicated to NoSQL layer.');
                    if (submitBtn) {
                        submitBtn.classList.remove('opacity-50', 'pointer-events-none');
                        submitBtn.innerHTML = originalContent;
                        if (window.lucide) window.lucide.createIcons();
                    }
                    form.reset();

                    // Trigger custom event for specific page logic
                    const event = new CustomEvent('luc:form-submitted', { detail: data });
                    window.dispatchEvent(event);
                }, 1200);
            };
        });
    };

    return {
        showToast,
        showPresentationStatus,
        init: () => {
            // showPresentationStatus(); // Removed as per request
            initForms();

            // Add custom styles for toast animations
            const style = document.createElement('style');
            style.textContent = `
                @keyframes slide-in {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                .animate-slide-in { animation: slide-in 0.3s ease-out forwards; }
            `;
            document.head.appendChild(style);
        }
    };
})();

// Auto-init on load
window.addEventListener('DOMContentLoaded', LUC_UI.init);
