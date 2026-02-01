// ==================== Global State Management ====================
const state = {
    uploadedFile: null,
    analysisResults: null,
    currentSlice: 1,
    totalSlices: 155,
    currentLanguage: localStorage.getItem('language') || 'ar'
};

// ==================== Language Direction Handler ====================
function updateLanguageDirection() {
    const html = document.documentElement;
    const lang = state.currentLanguage;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

// ==================== Translation Handler ====================
function applyTranslations() {
    const lang = state.currentLanguage;
    const trans = translations[lang];
    const navTrans = translationsNav[lang];
    
    // Apply translations to all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (trans[key]) {
            element.textContent = trans[key];
        }
    });
    
    // Apply translations to navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach((link, index) => {
        if (navTrans[index] !== undefined) {
            link.textContent = navTrans[index];
        }
    });
    
    // Update language toggle button text
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        const langText = langToggle.querySelector('.lang-text');
        if (langText) {
            langText.textContent = lang === 'ar' ? 'EN' : 'عربي';
        }
    }
}

function switchLanguage() {
    state.currentLanguage = state.currentLanguage === 'ar' ? 'en' : 'ar';
    localStorage.setItem('language', state.currentLanguage);
    updateLanguageDirection();
    applyTranslations();
    
    // Update all static text in the page
    document.querySelectorAll('.section-title span').forEach(el => {
        const i18nKey = el.getAttribute('data-i18n');
        if (i18nKey && translations[state.currentLanguage][i18nKey]) {
            el.textContent = translations[state.currentLanguage][i18nKey];
        }
    });
    
    // Update button texts
    const analyzeBtn = document.getElementById('analyze-btn');
    const resetBtn = document.getElementById('reset-btn');
    const downloadReportBtn = document.getElementById('download-report-btn');
    
    if (analyzeBtn) analyzeBtn.querySelector('span').textContent = translations[state.currentLanguage].analyze_btn;
    if (resetBtn) resetBtn.querySelector('span').textContent = translations[state.currentLanguage].reset_btn;
    if (downloadReportBtn) downloadReportBtn.querySelector('span').textContent = translations[state.currentLanguage].download_report;
}

// ==================== DOM Elements ====================
const elements = {
    uploadInput: document.getElementById('upload-image'),
    uploadZone: document.getElementById('main-upload-zone'),
    analyzeBtn: document.getElementById('analyze-btn'),
    resetBtn: document.getElementById('reset-btn'),
    resultsSection: document.getElementById('results'),
    progressFill: document.querySelector('.progress-fill'),
    progressPercent: document.getElementById('progress-percent'),
    resultsGrid: document.querySelector('.results-grid'),
    downloadSection: document.querySelector('.download-section'),
    downloadReportBtn: document.getElementById('download-report-btn'),
    sliceSlider: document.getElementById('slice-slider'),
    sliceNumber: document.getElementById('slice-number'),
    segmentationCanvas: document.getElementById('segmentation-canvas')
};

// ==================== Initialize App ====================
function init() {
    updateLanguageDirection();
    applyTranslations();
    setupEventListeners();
    setupSmoothScroll();
    setupNavigation();
    setupFAQ();
    setupScrollToTop();
    setupMobileMenu();
    setupIntersectionObserver();
}

// ==================== Mobile Menu Handler ====================
function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
}

// ==================== Setup FAQ Functionality ====================
function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close other open items
            faqItems.forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// ==================== Setup Scroll to Top ====================
function setupScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (!scrollTopBtn) {
        // Create scroll to top button if it doesn't exist
        const btn = document.createElement('button');
        btn.id = 'scrollTop';
        btn.className = 'scroll-top';
        btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        document.body.appendChild(btn);
    }
    
    const btn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });
    
    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==================== Intersection Observer for Section Animation ====================
function setupIntersectionObserver() {
    const sections = document.querySelectorAll('section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// ==================== Event Listeners Setup ====================
function setupEventListeners() {
    // File upload handler
    elements.uploadInput.addEventListener('change', handleFileUpload);
    
    // Drag and drop handlers
    elements.uploadZone.addEventListener('dragover', handleDragOver);
    elements.uploadZone.addEventListener('dragleave', handleDragLeave);
    elements.uploadZone.addEventListener('drop', handleDrop);
    
    // Button handlers
    elements.analyzeBtn.addEventListener('click', analyzeImages);
    elements.resetBtn.addEventListener('click', resetForm);
    
    // Slice slider handler
    if (elements.sliceSlider) {
        elements.sliceSlider.addEventListener('input', handleSliceChange);
    }
    
    // Download report handler
    if (elements.downloadReportBtn) {
        elements.downloadReportBtn.addEventListener('click', downloadReport);
    }
    
    // Language toggle handler
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', switchLanguage);
    }
}

// ==================== Smooth Scroll ====================
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==================== Navigation Active State ====================
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');

    // Set initial active state to home
    const homeLink = document.querySelector('.nav-links a[href="#home"]');
    if (homeLink) {
        homeLink.classList.add('active');
    }

    function updateActiveLink() {
        // Get only visible sections (not display: none)
        const visibleSections = Array.from(document.querySelectorAll('section[id]')).filter(section => {
            return section.offsetParent !== null && getComputedStyle(section).display !== 'none';
        });

        let current = 'home'; // Default to home
        const scrollPosition = window.pageYOffset + 250;

        visibleSections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        // Update active class
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);

    // Also update when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Add scroll event listener for navbar styling
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.pageYOffset > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ==================== File Upload Handlers ====================
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (file) {
        processFile(file);
    }
}

function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.style.borderColor = 'var(--primary-color)';
    e.currentTarget.style.background = 'rgba(102, 126, 234, 0.1)';
}

function handleDragLeave(e) {
    e.preventDefault();
    e.currentTarget.style.borderColor = '';
    e.currentTarget.style.background = '';
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.style.borderColor = '';
    e.currentTarget.style.background = '';
    
    const file = e.dataTransfer.files[0];
    if (file) {
        processFile(file);
        elements.uploadInput.files = e.dataTransfer.files;
    }
}

function processFile(file) {
    // Validate file extension
    const validExtensions = ['.nii', '.nii.gz'];
    const fileName = file.name.toLowerCase();
    const isValid = validExtensions.some(ext => fileName.endsWith(ext));
    
    if (!isValid) {
        showNotification('خطأ: يرجى رفع ملفات NIfTI فقط (.nii أو .nii.gz)', 'error');
        return;
    }
    
    // Store file in state
    state.uploadedFile = file;
    
    // Update UI
    const fileNameSpan = elements.uploadZone.querySelector('.file-name');
    const uploadText = elements.uploadZone.querySelector('.upload-text');
    
    elements.uploadZone.classList.add('has-file');
    uploadText.style.display = 'none';
    fileNameSpan.textContent = `✓ ${file.name}`;
    fileNameSpan.style.display = 'block';
    
    // Enable analyze button
    elements.analyzeBtn.disabled = false;
    
    showNotification(`تم رفع الملف بنجاح: ${file.name}`, 'success');
}

// ==================== Analysis Functions ====================
async function analyzeImages() {
    // Show results section
    elements.resultsSection.style.display = 'block';
    elements.resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Hide results grid initially
    elements.resultsGrid.style.display = 'none';
    elements.downloadSection.style.display = 'none';
    
    // Simulate analysis progress
    await simulateAnalysis();
    
    // Show results
    displayResults();
}

async function simulateAnalysis() {
    return new Promise((resolve) => {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            
            elements.progressFill.style.width = `${progress}%`;
            elements.progressPercent.textContent = `${Math.round(progress)}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(resolve, 500);
            }
        }, 200);
    });
}

function displayResults() {
    // Generate mock results (في الواقع، ستأتي هذه البيانات من الموديل)
    state.analysisResults = generateMockResults();
    
    // Hide progress
    document.querySelector('.progress-container').style.display = 'none';
    
    // Show results grid
    elements.resultsGrid.style.display = 'grid';
    elements.downloadSection.style.display = 'block';
    
    // Update result values
    updateResultValues();
    
    // Initialize canvas visualization
    initializeCanvas();
    
    showNotification('تم اكتمال التحليل بنجاح!', 'success');
}

function generateMockResults() {
    return {
        tumorStatus: 'تم اكتشاف ورم دماغي',
        volume: '12.5 سم³',
        location: 'الفص الجبهي الأيسر',
        confidence: 94,
        classifications: {
            ncr: 35,  // Necrotic/Non-enhancing tumor
            ed: 42,   // Edema
            et: 23    // Enhancing tumor
        }
    };
}

function updateResultValues() {
    const results = state.analysisResults;
    
    document.getElementById('tumor-status').textContent = results.tumorStatus;
    document.getElementById('tumor-volume').textContent = results.volume;
    document.getElementById('tumor-location').textContent = results.location;
    
    const confidenceFill = document.getElementById('confidence-fill');
    const confidenceText = document.getElementById('confidence-text');
    confidenceFill.style.width = `${results.confidence}%`;
    confidenceText.textContent = `${results.confidence}%`;
    
    document.getElementById('ncr-percent').textContent = `${results.classifications.ncr}%`;
    document.getElementById('ed-percent').textContent = `${results.classifications.ed}%`;
    document.getElementById('et-percent').textContent = `${results.classifications.et}%`;
}

function initializeCanvas() {
    const canvas = elements.segmentationCanvas;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    // Draw placeholder visualization
    drawSegmentationPlaceholder(ctx, canvas.width, canvas.height);
}

function drawSegmentationPlaceholder(ctx, width, height) {
    // Background
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(0, 0, width, height);
    
    // Draw mock brain scan
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 3;
    
    // Main circle (brain outline)
    ctx.strokeStyle = '#4b5563';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.stroke();
    
    // Inner details
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
        const r = radius * (0.2 + i * 0.15);
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, 2 * Math.PI);
        ctx.stroke();
    }
    
    // Tumor regions (colored areas)
    const regions = [
        { x: centerX - 30, y: centerY - 40, r: 25, color: '#ff6b6b' }, // NCR
        { x: centerX + 40, y: centerY - 20, r: 30, color: '#4ecdc4' }, // ED
        { x: centerX, y: centerY + 45, r: 20, color: '#ffe66d' }       // ET
    ];
    
    regions.forEach(region => {
        ctx.fillStyle = region.color;
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.arc(region.x, region.y, region.r, 0, 2 * Math.PI);
        ctx.fill();
        ctx.globalAlpha = 1;
    });
    
    // Slice indicator text
    ctx.fillStyle = '#e5e7eb';
    ctx.font = '14px Cairo';
    ctx.textAlign = 'center';
    ctx.fillText(`المقطع ${state.currentSlice} من ${state.totalSlices}`, centerX, height - 20);
}

function handleSliceChange(e) {
    state.currentSlice = parseInt(e.target.value);
    elements.sliceNumber.textContent = state.currentSlice;
    
    // Redraw canvas with new slice
    const canvas = elements.segmentationCanvas;
    if (canvas) {
        const ctx = canvas.getContext('2d');
        drawSegmentationPlaceholder(ctx, canvas.width, canvas.height);
    }
}

// ==================== Download Report ====================
function downloadReport() {
    showNotification('جاري إنشاء التقرير...', 'info');
    
    // Simulate report generation
    setTimeout(() => {
        // في التطبيق الحقيقي، ستقوم بإنشاء PDF فعلي
        const reportData = generateReportData();
        const blob = new Blob([reportData], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `brain-tumor-analysis-${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showNotification('تم تحميل التقرير بنجاح', 'success');
    }, 1000);
}

function generateReportData() {
    const results = state.analysisResults;
    const date = new Date().toLocaleDateString('ar-EG');
    
    return `
تقرير تحليل أورام المخ بالذكاء الاصطناعي
=====================================

التاريخ: ${date}
النظام: U-Net Brain Tumor Segmentation

نتائج التحليل:
--------------
حالة الورم: ${results.tumorStatus}
الحجم المقدر: ${results.volume}
الموقع: ${results.location}
مستوى الثقة: ${results.confidence}%

تصنيف الأنسجة:
--------------
الورم النخاعي (NCR/NET): ${results.classifications.ncr}%
الوذمة المحيطة (ED): ${results.classifications.ed}%
الورم المعزز (ET): ${results.classifications.et}%

الملف المستخدم:
----------------
${state.uploadedFile?.name || 'غير محدد'}

تنبيه:
------
هذا التقرير للأغراض التعليمية والبحثية فقط.
يجب استشارة طبيب مختص للتشخيص النهائي.

=====================================
تم إنشاء التقرير بواسطة: Brain Tumor Detection AI System
    `.trim();
}

// ==================== Reset Form ====================
function resetForm() {
    // Clear state
    state.uploadedFile = null;
    state.analysisResults = null;
    state.currentSlice = 1;
    
    // Clear file input
    elements.uploadInput.value = '';
    
    // Reset upload zone
    elements.uploadZone.classList.remove('has-file');
    const uploadText = elements.uploadZone.querySelector('.upload-text');
    const fileName = elements.uploadZone.querySelector('.file-name');
    uploadText.style.display = 'block';
    fileName.style.display = 'none';
    fileName.textContent = '';
    
    // Disable analyze button
    elements.analyzeBtn.disabled = true;
    
    // Hide results section
    elements.resultsSection.style.display = 'none';
    
    // Reset progress
    elements.progressFill.style.width = '0%';
    elements.progressPercent.textContent = '0%';
    document.querySelector('.progress-container').style.display = 'block';
    
    // Scroll to upload section
    document.getElementById('upload').scrollIntoView({ behavior: 'smooth' });
    
    showNotification('تم إعادة تعيين النموذج', 'info');
}

// ==================== Notification System ====================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes pulse {
        0%, 100% { 
            box-shadow: 0 0 0 0 rgba(168, 85, 247, 0.7);
        }
        50% { 
            box-shadow: 0 0 0 10px rgba(168, 85, 247, 0);
        }
    }
    
    @keyframes shimmer {
        0% { background-position: -1000px 0; }
        100% { background-position: 1000px 0; }
    }
`;
document.head.appendChild(style);

// ==================== Integration Point for AI Model ====================
/**
 * هذه الدالة هي نقطة التكامل مع الموديل الفعلي
 * عند إضافة الموديل، قم باستبدال generateMockResults() بهذه الدالة
 */
async function analyzeWithModel(file) {
    try {
        // 1. إعداد البيانات
        const formData = new FormData();
        formData.append('image', file);
        
        // 2. إرسال الطلب إلى API
        const response = await fetch('/api/analyze', {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error('فشل التحليل');
        }
        
        // 3. استقبال النتائج
        const results = await response.json();
        
        return results;
    } catch (error) {
        console.error('خطأ في التحليل:', error);
        showNotification('حدث خطأ أثناء التحليل. يرجى المحاولة مرة أخرى.', 'error');
        throw error;
    }
}

// ==================== Keyboard Shortcuts ====================
document.addEventListener('keydown', (e) => {
    // ESC to close mobile menu
    if (e.key === 'Escape') {
        const navLinks = document.getElementById('navLinks');
        if (navLinks) {
            navLinks.classList.remove('active');
        }
    }
    
    // Ctrl+Enter to analyze (if file is selected)
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const analyzeBtn = elements.analyzeBtn;
        if (analyzeBtn && !analyzeBtn.disabled) {
            analyzeBtn.click();
        }
    }
});

// ==================== Tab Navigation ====================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        const navLinks = document.getElementById('navLinks');
        if (navLinks && navLinks.classList.contains('active')) {
            const links = navLinks.querySelectorAll('a');
            const activeElement = document.activeElement;
            const linkIndex = Array.from(links).indexOf(activeElement);
            
            if (e.shiftKey && linkIndex === 0) {
                links[links.length - 1].focus();
                e.preventDefault();
            } else if (!e.shiftKey && linkIndex === links.length - 1) {
                links[0].focus();
                e.preventDefault();
            }
        }
    }
});

// ==================== Performance Monitoring ====================
const performanceStats = {
    uploadTime: 0,
    analysisTime: 0,
    totalTime: 0
};

// Log performance metrics
window.addEventListener('load', () => {
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page Load Time: ${pageLoadTime}ms`);
    }
});

// ==================== Error Handling ====================
window.addEventListener('error', (e) => {
    console.error('Global Error:', e.message);
    showNotification('حدث خطأ غير متوقع. يرجى تحديث الصفحة.', 'error');
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
    showNotification('حدث خطأ في معالجة الطلب. يرجى المحاولة مرة أخرى.', 'error');
});

// ==================== Initialize on Load ====================
document.addEventListener('DOMContentLoaded', init);
