const translations = {
    ar: {
        nav_home: "الرئيسية",
        nav_upload: "رفع الصورة",
        nav_medical: "معلومات طبية",
        nav_results: "النتائج",
        nav_about: "عن النظام",
        
        cert_badge_1: "معتمد",
        cert_badge_1_sub: "للأغراض البحثية",
        cert_badge_2: "تصنيف",
        cert_badge_2_sub: "AI الطبي",
        cert_badge_3: "آمن",
        cert_badge_3_sub: "معايير طبية",
        
        cert_header: "نظام تشخيص معتمد",
        hero_title_main: "تشخيص أورام المخ",
        hero_title_sub: "بالذكاء الاصطناعي",
        hero_subtitle: "نظام قائم على تقنية U-Net للتعلم العميق",
        hero_description: "منصة تحليل طبية متقدمة تستخدم الذكاء الاصطناعي لتحليل صور الرنين المغناطيسي وتقسيم الأورام بدقة تصل إلى 98%. نتائج فورية موثوقة تدعم القرارات الطبية.",
        
        feature_accuracy: "دقة عالية",
        feature_accuracy_desc: "معدل دقة 98% في التحليل",
        feature_speed: "سريع جداً",
        feature_speed_desc: "نتائج خلال ثوانٍ معدودة",
        feature_secure: "آمن وموثوق",
        feature_secure_desc: "معايير طبية دولية",
        
        hero_cta: "ابدأ التحليل الآن",
        
        warning_title: "⚠️ تنبيه طبي مهم",
        warning_text: "هذا النظام مخصص للأغراض التعليمية والبحثية فقط. النتائج المعروضة إرشادية ولا تغني عن استشارة الطبيب المختص. يجب دائماً مراجعة أخصائي الأشعة والأورام للتشخيص النهائي.",
        
        upload_title: "رفع صورة الرنين المغناطيسي",
        upload_subtitle: "قم برفع ملف صورة NIfTI الخاص بك للتحليل",
        upload_label: "صورة الرنين المغناطيسي",
        upload_desc: "ارفع صورة واحدة بصيغة NIfTI",
        upload_placeholder: "اضغط أو اسحب الملف",
        upload_info: "تدعم الصيغ: .nii و .nii.gz",
        
        analyze_btn: "تحليل الصورة",
        reset_btn: "إعادة تعيين",
        
        results_title: "نتائج التحليل",
        progress_text: "جاري التحليل... ",
        
        analysis_summary: "ملخص التحليل",
        tumor_status: "حالة الورم",
        tumor_volume: "الحجم المقدر",
        tumor_location: "الموقع",
        confidence: "مستوى الثقة",
        
        segmentation_preview: "معاينة التقسيم",
        slice_label: "المقطع",
        
        tissue_classification: "تصنيف الأنسجة",
        ncr_label: "الورم النخاعي (NCR/NET)",
        ed_label: "الوذمة المحيطة (ED)",
        et_label: "الورم المعزز (ET)",
        
        download_report: "تحميل التقرير الكامل",
        
        about_title: "عن النظام",
        about_01_title: "التشخيص الآلي",
        about_01_desc: "يستخدم النظام تقنيات التعلم العميق لتحليل صور الرنين المغناطيسي وتحديد أورام المخ بشكل آلي",
        about_02_title: "نتائج فورية",
        about_02_desc: "احصل على نتائج تفصيلية وتقارير شاملة في ثوانٍ معدودة بدلاً من ساعات طويلة",
        about_03_title: "دقة عالية",
        about_03_desc: "نموذج مدرب بدقة 98% لتحديد وتقسيم أورام المخ من صور الرنين المغناطيسي",
        
        medical_title: "معلومات طبية",
        
        tumors_category: "أنواع الأورام",
        ncr: "النسيج السليم (NCR)",
        ncr_desc: "المناطق السليمة والطبيعية في الدماغ التي لا تتأثر بالورم.",
        ed: "الوذمة (ED)",
        ed_desc: "انتفاخ والتهاب حول الورم يحدث بسبب السوائل الزائدة.",
        et: "الورم النشط (ET)",
        et_desc: "الجزء النشط والمتنامي من الورم السرطاني.",
        
        sequences_category: "تسلسلات الرنين",
        t1: "T1",
        t1_desc: "تسلسل يوفر صورة مفصلة للتشريح وتحديد النسيج.",
        t1ce: "T1 محسن",
        t1ce_desc: "صورة T1 محسنة بمادة تباين لتحديد الورم النشط.",
        t2: "T2",
        t2_desc: "تسلسل حساس للسوائل ويظهر الوذمة والتورم.",
        flair: "FLAIR",
        flair_desc: "تسلسل متقدم يفضل الأنسجة المرضية على السوائل.",
        
        about_text: "نظام تشخيص أورام المخ بالذكاء الاصطناعي",
        footer_copyright: "للأغراض التعليمية والبحثية فقط • 2024",
        
        no_tumor: "لا يوجد ورم",
        tumor_detected: "تم اكتشاف ورم",
        high_risk: "مخاطر عالية",
        
        download_pdf: "تحميل PDF",
        view_details: "عرض التفاصيل",
        
        analysis_complete: "اكتمل التحليل",
        processing: "جاري المعالجة...",
        upload_complete: "تم رفع الملف بنجاح",
        
        brain_forming: "تكوين النموذج...",
        analyzing: "جاري تحليل الصورة...",
        segmenting: "جاري تقسيم الأنسجة...",
        generating_report: "جاري إنشاء التقرير...",
        
        results_summary: "ملخص النتائج",
        tumor_characteristics: "خصائص الورم",
        recommendation: "توصية",
        consult_physician: "يرجى استشارة الطبيب للحصول على تشخيص دقيق"
    },
    en: {
        nav_home: "Home",
        nav_upload: "Upload Image",
        nav_medical: "Medical Info",
        nav_results: "Results",
        nav_about: "About",
        
        cert_badge_1: "Certified",
        cert_badge_1_sub: "For Research",
        cert_badge_2: "Classification",
        cert_badge_2_sub: "Medical AI",
        cert_badge_3: "Secure",
        cert_badge_3_sub: "Medical Standards",
        
        cert_header: "Certified Diagnosis System",
        hero_title_main: "Brain Tumor Detection",
        hero_title_sub: "With Advanced AI",
        hero_subtitle: "System based on U-Net Deep Learning Technology",
        hero_description: "An advanced medical analysis platform using artificial intelligence to analyze MRI images and segment tumors with up to 98% accuracy. Instant, reliable results to support medical decisions.",
        
        feature_accuracy: "High Accuracy",
        feature_accuracy_desc: "98% analysis accuracy rate",
        feature_speed: "Very Fast",
        feature_speed_desc: "Results in seconds",
        feature_secure: "Secure & Reliable",
        feature_secure_desc: "International medical standards",
        
        hero_cta: "Start Analysis Now",
        
        warning_title: "⚠️ Important Medical Alert",
        warning_text: "This system is for educational and research purposes only. The displayed results are indicative and do not replace consultation with a specialist physician. Always consult a radiology and oncology specialist for final diagnosis.",
        
        upload_title: "Upload MRI Image",
        upload_subtitle: "Upload your NIfTI image file for analysis",
        upload_label: "MRI Image",
        upload_desc: "Upload a single NIfTI format image",
        upload_placeholder: "Click or drag file",
        upload_info: "Supported formats: .nii and .nii.gz",
        
        analyze_btn: "Analyze Image",
        reset_btn: "Reset",
        
        results_title: "Analysis Results",
        progress_text: "Analyzing... ",
        
        analysis_summary: "Analysis Summary",
        tumor_status: "Tumor Status",
        tumor_volume: "Estimated Volume",
        tumor_location: "Location",
        confidence: "Confidence Level",
        
        segmentation_preview: "Segmentation Preview",
        slice_label: "Slice",
        
        tissue_classification: "Tissue Classification",
        ncr_label: "Necrotic Core (NCR/NET)",
        ed_label: "Peritumoral Edema (ED)",
        et_label: "Enhancing Tumor (ET)",
        
        download_report: "Download Full Report",
        
        about_title: "About the System",
        about_01_title: "Automated Diagnosis",
        about_01_desc: "The system uses deep learning technologies to analyze MRI images and automatically detect brain tumors",
        about_02_title: "Instant Results",
        about_02_desc: "Get detailed results and comprehensive reports in seconds instead of hours",
        about_03_title: "High Accuracy",
        about_03_desc: "Model trained with 98% accuracy for brain tumor detection and segmentation from MRI images",
        
        medical_title: "Medical Information",
        
        tumors_category: "Tumor Types",
        ncr: "Healthy Tissue (NCR)",
        ncr_desc: "Healthy and normal areas of the brain unaffected by the tumor.",
        ed: "Edema (ED)",
        ed_desc: "Swelling and inflammation around the tumor caused by excess fluids.",
        et: "Active Tumor (ET)",
        et_desc: "The active and growing part of the cancerous tumor.",
        
        sequences_category: "MRI Sequences",
        t1: "T1",
        t1_desc: "Sequence providing detailed anatomy and tissue identification.",
        t1ce: "T1 Enhanced",
        t1ce_desc: "T1 image enhanced with contrast material to identify active tumor.",
        t2: "T2",
        t2_desc: "Sequence sensitive to fluids showing edema and swelling.",
        flair: "FLAIR",
        flair_desc: "Advanced sequence that highlights pathological tissues over fluids.",
        
        about_text: "Brain Tumor AI Detection System",
        footer_copyright: "For Educational & Research Purposes Only • 2024",
        
        no_tumor: "No Tumor",
        tumor_detected: "Tumor Detected",
        high_risk: "High Risk",
        
        download_pdf: "Download PDF",
        view_details: "View Details",
        
        analysis_complete: "Analysis Complete",
        processing: "Processing...",
        upload_complete: "File Uploaded Successfully",
        
        brain_forming: "Building Model...",
        analyzing: "Analyzing Image...",
        segmenting: "Segmenting Tissues...",
        generating_report: "Generating Report..."
    }
};

const translationsNav = {
    ar: ["الرئيسية", "رفع الصورة", "معلومات طبية", "النتائج", "عن النظام"],
    en: ["Home", "Upload Image", "Medical Info", "Results", "About"]
};
