/**
 * CodeX News — Gaza & Palestine Reports (Local Edition)
 * مفصول كليًا عن JSONBin — أضف أو عدّل التقارير مباشرة داخل مصفوفة GAZA_REPORTS
 */

const GAZA_REPORTS = [
    {
        id: "palestine-history-new",
        company: "ملف التوثيق التاريخي",
        shortTitle: "فلسطين: من الجذور إلى الحاضر (مسودة قابلة للتحديث)",
        fullTitle: "فلسطين: الرواية الموثقة من الجذور التاريخية حتى حرب غزة",
        date: "2026-12-18",
        category: "توثيق وتاريخ",
        source: "أرشيف CodeX News",
        imageUrl: "", // ضع رابط الصورة هنا إن وُجدت
        summary: "مساحة مخصصة لخلاصة التقرير الجديد بعد إعادة صياغته بمصادر وتواريخ دقيقة.",
        content: `
## مقدمة الملف

هذا تقرير تجريبي محلي جاهز لاستقبال الصياغة الجديدة والمدقّقة. يمكنك الكتابة بصيغة **Markdown** كاملة (عناوين، نقاط، اقتباسات، وروابط مصادر).

> «التوثيق الدقيق بالمصادر الأولية هو أقوى سلاح لحفظ الذاكرة من التشكيك أو المحو.»

### أبرز المحاور المقترحة للنسخة المحدثة:
- الجذور التاريخية وفترة الانتداب البريطاني (1917–1948)
- النكبة والتوثيق الشفوي للقرى المهجّرة
- محطات 1967 والانتفاضات الشعبية
- الحصار وحرب غزة بالأرقام والتقارير الأممية الموثّقة
        `,
        codexNewsOpinion: {
            type: "محايد", // القيم المتاحة: "إيجابي" | "نقدي" | "محايد"
            title: "ملاحظة هيئة التحرير",
            text: "سيتم تحديث هذا الملف تباعًا وفق منهجية توثيق تعتمد على الأرشيفات الرسمية والتقارير الدولية المؤرخة."
        },
        tags: ["فلسطين", "توثيق", "التاريخ", "غزة"],
        video: {
            title: "وثائقي: تاريخ فلسطين من النكبة إلى اليوم",
            embedUrl: "https://www.youtube.com/embed/f0oy-NicIgE?si=1FLa9M51uGtMlJSq"
        },
        dramaticEffect: false,      // true لتفعيل تأثير القطرات الحمراء أعلى التقرير
        showSolidarityBanner: true  // true لإظهار بطاقة التضامن في نهاية التقرير
    },
    {
        id: "gaza-crisis-new",
        company: "سجل الحوادث الميدانية",
        shortTitle: "غزة تحت النار: سجل الوقائع الإنسانية (قيد الإعداد)",
        fullTitle: "غزة تحت النار: التوثيق الميداني للمأساة الإنسانية",
        date: "2026-12-18",
        category: "ملف غزة",
        source: "وحدة الرصد والتوثيق",
        imageUrl: "",
        summary: "ملف مفتوح لتوثيق الوقائع الميدانية والإنسانية في قطاع غزة بالاستناد إلى البيانات الموثقة والشهادات الحية.",
        content: `
## سجل الوقائع

جاهز لإضافة النص الجديد المحدّث وتفاصيل المحطات الزمنية والأرقام الموثقة من تقارير الأمم المتحدة والمنظمات الحقوقية.
        `,
        codexNewsOpinion: null, // اتركه null إذا لم ترغب في عرض صندوق الرأي
        tags: ["غزة", "ملف الحوادث", "توثيق ميداني"],
        video: {
            title: "وثائقي عن غزة",
            embedUrl: "https://www.youtube.com/embed/wgunTYFrtec?si=v_6jZXVbOU_EXhco"
        },
        dramaticEffect: true,
        showSolidarityBanner: true
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const reportsListNav = document.getElementById("reports-list-nav");
    const mainContent = document.getElementById("main-content");
    const desktopNav = document.getElementById("nav-links");
    const mobileNav = document.getElementById("mobile-nav-links");
    const mobileMenuButton = document.getElementById("mobile-menu-button");
    const mobileMenu = document.getElementById("mobile-menu");

    // 1. تمييز الصفحة النشطة في شريط التنقل
    function getCurrentPageName() {
        const path = window.location.pathname;
        return decodeURIComponent(path.substring(path.lastIndexOf("/") + 1));
    }

    function highlightActiveNav() {
        const currentPage = getCurrentPageName();
        const allLinks = [];

        if (desktopNav) desktopNav.querySelectorAll("a").forEach(a => allLinks.push(a));
        if (mobileNav) mobileNav.querySelectorAll("a").forEach(a => allLinks.push(a));

        const subPageParents = {
            "News reports.html": ["News Gain.html", "News Analytics.html", "News Opinion.html"],
            "News technology.html": ["AI.html", "Devices.html", "Software.html"]
        };

        allLinks.forEach(link => {
            const href = link.getAttribute("href") || "";
            const linkPage = href.split("/").pop();

            if (linkPage === currentPage) {
                link.classList.add("text-red-800", "font-extrabold");
                link.classList.remove("text-gray-700", "font-semibold");
            }
        });

        for (const parentPage in subPageParents) {
            if (subPageParents[parentPage].includes(currentPage)) {
                const parentLink = allLinks.find(
                    a => (a.getAttribute("href") || "").split("/").pop() === parentPage
                );
                if (parentLink) {
                    parentLink.classList.add("text-red-800", "font-extrabold");
                    parentLink.classList.remove("text-gray-700", "font-semibold");
                }
            }
        }
    }

    // 2. بناء قائمة التقارير في العمود الجانبي
    function renderReportsList(reports) {
        if (!reportsListNav) return;

        if (!Array.isArray(reports) || reports.length === 0) {
            reportsListNav.innerHTML = `
                <div class="text-center text-gray-500 py-4 px-2">
                    <p class="text-base">لا توجد تقارير مضافة في الأرشيف المحلي بعد.</p>
                </div>
            `;
            return;
        }

        reportsListNav.innerHTML = reports.map(report => `
            <button class="news-item block w-full text-right p-3 my-1 transition-colors duration-200" data-id="${report.id}">
                <div class="font-bold company">${report.company || "ملف خاص"}</div>
                <div class="text-sm title">${report.shortTitle || "بلا عنوان"}</div>
            </button>
        `).join("");
    }

    // 3. بناء بطاقة التضامن السفلية
    function buildSolidarityBanner() {
        return `
            <div class="gaza-message-container mt-12 p-8 bg-gray-900 text-white rounded-lg shadow-lg text-center relative overflow-hidden">
                <div class="absolute inset-0 z-0">
                    <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span class="text-8xl font-extrabold opacity-20">
                            <span class="text-black inline-block px-1">الحر</span><span class="bg-red-700 inline-block px-1">و</span><span class="bg-green-700 inline-block px-1">ب</span>
                        </span>
                    </div>
                </div>
                <div class="relative z-10">
                    <h3 class="text-3xl md:text-4xl font-extrabold mb-4 flex items-center justify-between w-full">
                        <span class="text-red-600 order-1">تتضامن مع غزة</span>
                        <span class="order-2">CODEX NEWS</span>
                    </h3>
                    <p class="text-lg md:text-xl leading-relaxed font-semibold text-gray-200">
                        تتقدم كوديكس بخالص التعازي لأهلنا في غزة، وتؤكد التزامها الكامل بتوثيق الحقيقة والوقوف إلى جانبهم في هذه المحنة الإنسانية.
                    </p>
                </div>
            </div>
        `;
    }

    // 4. بناء صندوق الفيديو المضمن (YouTube)
    function buildVideoSection(video) {
        if (!video || !video.embedUrl) return "";

        return `
            <div class="mt-10 pt-6 border-t border-stone-300 text-center">
                <h2 class="font-editorial text-2xl font-bold text-neutral-900 mb-4">
                    ${video.title || "وثائقي مرتبط بالملف"}
                </h2>
                <div class="aspect-video w-full max-w-2xl mx-auto overflow-hidden border-2 border-neutral-900 shadow-lg">
                    <iframe
                        src="${video.embedUrl}"
                        title="${video.title || "YouTube video player"}"
                        frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allowfullscreen
                        class="w-full h-full">
                    </iframe>
                </div>
            </div>
        `;
    }

    // 5. بناء تأثير القطرات العلوي للتقارير المأساوية
    function buildBloodDripEffect() {
        return `
            <div class="blood-drip-container" aria-hidden="true">
                <div class="blood-drip"></div>
                <div class="blood-drip"></div>
                <div class="blood-drip"></div>
                <div class="blood-drip"></div>
                <div class="blood-drip"></div>
                <div class="blood-drip"></div>
                <div class="blood-drip"></div>
                <div class="blood-drip"></div>
            </div>
        `;
    }

    // 6. عرض التقرير المختار في العمود الرئيسي
    function displayReport(reportId, updateHash = false) {
        if (!mainContent) return;

        const report = GAZA_REPORTS.find(r => r.id === reportId);
        if (!report) {
            mainContent.innerHTML = `
                <div class="placeholder bg-[#f8f5ee] border-2 border-neutral-900 p-8 text-center">
                    <h2 class="font-editorial text-3xl font-bold mb-3">التقرير غير موجود!</h2>
                    <p class="text-base text-stone-700">لم يتم العثور على التقرير بالمعرّف: <strong>${reportId}</strong>.</p>
                </div>
            `;
            return;
        }

        // محتوى جسم التقرير
        let bodyHtml = "";

        if (report.summary) {
            bodyHtml += `
                <div class="bg-blue-50 p-6 rounded-lg mb-8 shadow-md border-r-4 border-blue-600">
                    <h3 class="text-2xl font-bold text-blue-800 mb-3 flex items-center">
                        <i class="fas fa-info-circle text-blue-600 ml-3"></i>
                        خلاصة التقرير:
                    </h3>
                    <p class="text-gray-800 leading-relaxed text-lg">${report.summary}</p>
                </div>
            `;
        }

        if (typeof marked !== "undefined" && typeof marked.parse === "function") {
            bodyHtml += marked.parse(report.content || "لا يوجد محتوى لهذا التقرير.");
        } else {
            bodyHtml += `<p>${report.content || "لا يوجد محتوى لهذا التقرير."}</p>`;
        }

        // صندوق رأي CodeX News (اختياري)
        if (report.codexNewsOpinion) {
            const op = report.codexNewsOpinion;
            const styleClass =
                op.type === "إيجابي"
                    ? "border-green-600 bg-green-50 text-green-800"
                    : op.type === "نقدي"
                    ? "border-red-600 bg-red-50 text-red-800"
                    : "border-blue-600 bg-blue-50 text-blue-800";

            const iconClass =
                op.type === "إيجابي"
                    ? "fa-thumbs-up"
                    : op.type === "نقدي"
                    ? "fa-thumbs-down"
                    : "fa-lightbulb";

            bodyHtml += `
                <div class="mt-8 p-6 rounded-lg shadow-inner ${styleClass} border-t-4">
                    <h3 class="text-2xl font-extrabold mb-3 flex items-center">
                        <i class="fas ${iconClass} ml-3"></i>
                        ${op.title || "ملاحظة تحريرية"}
                    </h3>
                    <p class="leading-relaxed text-lg">${op.text || ""}</p>
                </div>
            `;
        }

        // الوسوم
        const tagsHtml =
            Array.isArray(report.tags) && report.tags.length > 0
                ? `
                    <div class="report-tags mt-10 pt-6 border-t border-gray-200 text-right">
                        <span class="font-semibold text-gray-700 ml-3 text-base">الوسوم:</span>
                        ${report.tags
                            .map(tag => `<span class="inline-block rounded-full m-1 transition-colors duration-200">#${tag}</span>`)
                            .join("")}
                    </div>
                `
                : "";

        // صورة التقرير (اختيارية)
        const imageHtml = report.imageUrl
            ? `<img src="${report.imageUrl}" alt="${report.fullTitle || "صورة التقرير"}" class="w-full h-auto max-h-[36rem] object-cover mb-8">`
            : "";

        // تجميع القالب النهائي
        mainContent.innerHTML = `
            <div class="report-detail-container bg-white p-8 md:p-10 relative overflow-hidden ${report.dramaticEffect ? "blood-stained-background" : ""}">
                ${report.dramaticEffect ? buildBloodDripEffect() : ""}
                ${imageHtml}

                <h1 class="text-3xl md:text-5xl font-extrabold mb-5 leading-tight">
                    ${report.fullTitle || "بلا عنوان"}
                </h1>

                <div class="report-meta flex flex-wrap items-center mb-8">
                    <span class="flex items-center">
                        <i class="fas fa-building ml-2"></i>
                        بواسطة: <strong class="text-neutral-900 mr-1">${report.company || "غير محدد"}</strong>
                    </span>
                    <span class="flex items-center">
                        <i class="fas fa-calendar-alt ml-2"></i>
                        التاريخ: <strong class="text-neutral-900 mr-1">${report.date || "غير محدد"}</strong>
                    </span>
                    <span class="flex items-center">
                        <i class="fas fa-tag ml-2"></i>
                        الفئة: <strong class="text-neutral-900 mr-1">${report.category || "غير محدد"}</strong>
                    </span>
                    ${
                        report.source
                            ? `<span class="flex items-center">
                                   <i class="fas fa-bookmark ml-2"></i>
                                   المصدر: <strong class="text-neutral-900 mr-1">${report.source}</strong>
                               </span>`
                            : ""
                    }
                </div>

                <div class="report-body prose lg:prose-lg max-w-none">
                    ${bodyHtml}
                </div>

                ${tagsHtml}
                ${buildVideoSection(report.video)}
                ${report.showSolidarityBanner ? buildSolidarityBanner() : ""}
            </div>
        `;

        setActiveSidebarItem(reportId);

        if (updateHash) {
            history.replaceState(null, "", `#${reportId}`);
        }
    }

    // 7. تفعيل العنصر المختار في الفهرس الجانبي
    function setActiveSidebarItem(activeId) {
        if (!reportsListNav) return;

        reportsListNav.querySelectorAll(".news-item").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.id === activeId);
        });
    }

    // 8. تفعيل النقر على الفهرس الجانبي
    if (reportsListNav) {
        reportsListNav.addEventListener("click", e => {
            const item = e.target.closest(".news-item");
            if (!item) return;

            displayReport(item.dataset.id, true);

            // تمرير سلس لبداية التقرير على شاشات الموبايل
            if (window.innerWidth < 1024 && mainContent) {
                mainContent.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    }

    // 9. قائمة الموبايل
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
    }

    // 10. التشغيل الفوري من البيانات المحلية
    function init() {
        highlightActiveNav();
        renderReportsList(GAZA_REPORTS);

        if (GAZA_REPORTS.length === 0) {
            mainContent.innerHTML = `
                <div class="placeholder bg-[#f8f5ee] border-2 border-neutral-900 p-10 text-center">
                    <h2 class="font-editorial text-3xl font-bold text-neutral-900 mb-2">الأرشيف فارغ حاليًا</h2>
                    <p class="text-stone-700">أضف التقارير الجديدة داخل مصفوفة GAZA_REPORTS في ملف gaza.js.</p>
                </div>
            `;
            return;
        }

        // دعم فتح تقرير محدد عبر الرابط مثل gaza.html#gaza-crisis-new
        const hashId = window.location.hash.replace("#", "");
        const matchedReport = GAZA_REPORTS.find(r => r.id === hashId);
        displayReport(matchedReport ? matchedReport.id : GAZA_REPORTS[0].id);
    }

    window.addEventListener("hashchange", () => {
        const hashId = window.location.hash.replace("#", "");
        if (GAZA_REPORTS.some(r => r.id === hashId)) {
            displayReport(hashId);
        }
    });

    init();
});
