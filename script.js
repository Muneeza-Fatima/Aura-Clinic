/**
 * AURA Clinic - Core Frontend Logic (Web3Forms Enabled)
 * Refined and premium standard vocabulary presentation.
 */

// Simplified, elegant clinical dataset mapping
const servicesDatabase = {
    acne: {
        title: "Medical Acne Suite",
        badge: "TREATMENT MODULE // ACTIVE",
        treatments: [
            {
                name: "Advanced Chemical Peel",
                desc: "Medical-grade skin exfoliating solutions designed specifically to target deep breakouts and clear acne causing impurities without damaging skin cells.",
                downtime: "12-24 Hours Slight Redness",
                sessions: "3-4 Sessions Recommended",
                icon: "fa-bolt-lightning"
            },
            {
                name: "Photodynamic Light Therapy",
                desc: "Targeted 415nm intense light wavelengths to safely clear bacteria clusters, minimize deep skin congestion, and prevent future breakouts.",
                downtime: "No Recovery Time Needed",
                sessions: "6 Sessions Plan",
                icon: "fa-wave-square"
            },
            {
                name: "Deep Cleansing Extraction",
                desc: "Thorough manual skin clearing under professional magnification, followed by a soothing salicylic wash to balance your skin protective layer.",
                downtime: "Minimal Flaking",
                sessions: "Monthly Maintenance",
                icon: "fa-shield-halved"
            }
        ]
    },
    injectables: {
        title: "Sculpt & Lift Injectables",
        badge: "TREATMENT MODULE // ACTIVE",
        treatments: [
            {
                name: "Natural Expressions Botox",
                desc: "Precision injection placement that relaxes fine lines and reduces forehead wrinkles while completely preserving your natural facial expressions.",
                downtime: "4 Hours Routine Aftercare",
                sessions: "Lasts 4-6 Months",
                icon: "fa-crosshairs"
            },
            {
                name: "Hyaluronic Contour Dermal Filler",
                desc: "Deep structure placement designed to softly define high cheekbones, refine the jawline, and lift lines for beautiful shadow balance.",
                downtime: "48 Hours Minor Swelling",
                sessions: "Lasts 12-18 Months",
                icon: "fa-bezier-curve"
            },
            {
                name: "Collagen Biostimulator",
                desc: "Premium skin micro-treatments that naturally trigger your own body organic production of essential collagen fibers over 60 days.",
                downtime: "None / Simple Light Massage",
                sessions: "3 Step Protocol Pack",
                icon: "fa-dna"
            }
        ]
    },
    laser: {
        title: "Precision Laser Solutions",
        badge: "TREATMENT MODULE // ACTIVE",
        treatments: [
            {
                name: "Fractional CO2 Laser Resurfacing",
                desc: "Micro-fine targeting laser columns that safely clear top damaged skin surfaces to reveal smooth, completely refreshed skin texture.",
                downtime: "5-7 Days Gentle Peeling",
                sessions: "1-2 Annual Treatments",
                icon: "fa-microchip"
            },
            {
                name: "Advanced Pigment Removal",
                desc: "Ultra-fast laser waves that break down dark sun spots and pigmentation into tiny micro-particles for simple, natural body clearance.",
                downtime: "1-2 Days Light Crusting",
                sessions: "4 Sessions Track",
                icon: "fa-wand-magic-sparkles"
            },
            {
                name: "Sub-Dermal Tightening Lift",
                desc: "Deep, comfortable skin heating to lift and tighten underlying skin layers instantly. Leaves the skin outer surface completely untouched.",
                downtime: "Instant Regular Return",
                sessions: "5 Cycles Treatment Plan",
                icon: "fa-temperature-arrow-up"
            }
        ]
    },
    facials: {
        title: "Clinical Resurfacing",
        badge: "TREATMENT MODULE // ACTIVE",
        treatments: [
            {
                name: "Vortex Hydra Extraction",
                desc: "Gentle vacuum extraction combined with direct, rich skin infusions of pure medical vitamins, antioxidants, and anti-aging peptides.",
                downtime: "Instant Glowing Skin Finish",
                sessions: "Continuous Monthly Plan",
                icon: "fa-faucet-drip"
            },
            {
                name: "Nourishing Peptide Skin Stamp",
                desc: "Direct delivery of highly active, skin repairing nutrients deep into surface layers to instantly accelerate healthy tissue recovery.",
                downtime: "No Post Treatment Downtime",
                sessions: "Perfect Before Big Events",
                icon: "fa-capsules"
            },
            {
                name: "Diamond Micro Exfoliation",
                desc: "Careful mechanical diamond-tip diamond polishing to sweep away dead skin cells while deep feeding custom barrier protective serums.",
                downtime: "12 Hours Light Warmth",
                sessions: "4 Stage Skin Plan",
                icon: "fa-gem"
            }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initTreatmentExplorer();
    initBeforeAfterSlider();
    initLiveSlotsEngine();
    initSecureIntakeForm();
    initMobileNav();
});

// 1. Treatment Explorer Logic
function initTreatmentExplorer() {
    const serviceCards = document.querySelectorAll('.service-card');
    const closeBtn = document.getElementById('close-tray-btn');
    const tray = document.getElementById('treatments-detail-tray');
    
    if (!serviceCards.length) return; // Guard clause if elements don't exist

    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-category');
            renderSubTreatments(cat);
        });
    });

    if (closeBtn && tray) {
        closeBtn.addEventListener('click', () => {
            tray.classList.add('hidden');
            tray.classList.remove('tray-slide-up');
        });
    }
}

function renderSubTreatments(category) {
    const tray = document.getElementById('treatments-detail-tray');
    const grid = document.getElementById('tray-content-grid');
    const catTitle = document.getElementById('tray-category-title');
    const catBadge = document.getElementById('tray-category-badge');

    const data = servicesDatabase[category];
    if (!data || !tray || !grid) return;

    let htmlContent = "";
    data.treatments.forEach(t => {
        htmlContent += `
            <div class="bg-[#131A2E] p-6 border border-white/5 flex flex-col justify-between hover:border-goldLiquid/40 transition-all duration-300">
                <div>
                    <div class="flex items-center gap-4 mb-4">
                        <span class="w-10 h-10 bg-obsidian text-goldLiquid border border-white/10 flex items-center justify-center"><i class="fa-solid ${t.icon}"></i></span>
                        <h4 class="font-bold uppercase tracking-wider font-serif text-sm text-white">${t.name}</h4>
                    </div>
                    <p class="text-mutedGrey text-xs leading-relaxed mb-6 font-light">${t.desc}</p>
                </div>
                <div class="space-y-2 border-t border-white/10 pt-4">
                    <div class="flex justify-between text-[10px] font-bold tracking-wider text-mutedGrey">
                        <span>EXPECTED DOWNTIME:</span>
                        <span class="text-goldLiquid">${t.downtime}</span>
                    </div>
                    <div class="flex justify-between text-[10px] font-bold tracking-wider text-white/40">
                        <span>RECOMMENDED INTERVALS:</span>
                        <span>${t.sessions}</span>
                    </div>
                    <button type="button" onclick="assignPathwayDirectly('${data.title}')" class="w-full mt-4 bg-transparent hover:bg-goldLiquid hover:text-obsidian border border-white/20 hover:border-goldLiquid text-[10px] font-bold py-3 uppercase tracking-widest transition-all duration-300">SELECT THIS TRACK</button>
                </div>
            </div>
        `;
    });

    catTitle.textContent = data.title;
    catBadge.textContent = data.badge;
    grid.innerHTML = htmlContent;

    tray.classList.remove('hidden');
    tray.classList.add('tray-slide-up');
    tray.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

window.assignPathwayDirectly = function(pathwayTitle) {
    const selector = document.getElementById('skin_concern');
    if (!selector) return;
    for (let i = 0; i < selector.options.length; i++) {
        if (selector.options[i].text.includes(pathwayTitle) || (pathwayTitle.includes("Acne") && selector.options[i].text.includes("Acne"))) {
            selector.selectedIndex = i;
            break;
        }
    }
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
};

// 2. Before/After Split Interaction Slider
function initBeforeAfterSlider() {
    const container = document.getElementById('before-after-container');
    const afterLayer = document.getElementById('after-image-layer');
    const handle = document.getElementById('slider-handle');

    if (!container || !afterLayer || !handle) return;

    const updateSliderView = (clientX) => {
        let rect = container.getBoundingClientRect();
        let position = ((clientX - rect.left) / rect.width) * 100;
        
        if (position < 0) position = 0;
        if (position > 100) position = 100;

        afterLayer.style.width = `${position}%`;
        handle.style.left = `${position}%`;
    };

    container.addEventListener('mousemove', (e) => updateSliderView(e.clientX));
    container.addEventListener('touchmove', (e) => {
        if (e.touches[0]) updateSliderView(e.touches[0].clientX);
    });
}

// 3. Network Available Slots Simulator
function initLiveSlotsEngine() {
    const dateInput = document.getElementById('booking_date');
    const slotsContainer = document.getElementById('live-slots-container');
    const slotsWrapper = document.getElementById('slots-wrapper');
    const selectedSlotInput = document.getElementById('selected-slot-time');

    if (!dateInput || !slotsContainer || !slotsWrapper) return;

    dateInput.addEventListener('change', async () => {
        slotsContainer.classList.remove('hidden');
        slotsWrapper.innerHTML = `
            <div class="col-span-3 text-center text-[10px] text-mutedGrey py-4 uppercase tracking-widest">
                <i class="fa-solid fa-circle-notch fa-spin text-goldLiquid mr-2"></i> Checking Available Openings...
            </div>
        `;

        try {
            const rawSlots = await executeAsyncNetworkLookup(dateInput.value);
            slotsWrapper.innerHTML = "";
            
            rawSlots.forEach(slot => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `px-3 py-3 border text-[10px] font-bold uppercase tracking-wider transition-all duration-200 ${
                    slot.available 
                    ? 'border-white/10 text-white hover:border-goldLiquid hover:bg-goldLiquid hover:text-obsidian' 
                    : 'border-white/5 bg-white/5 text-white/20 cursor-not-allowed'
                }`;
                btn.innerHTML = `${slot.time} ${slot.available ? '' : '<span class="block text-[8px] opacity-40">BOOKED</span>'}`;
                
                if (slot.available) {
                    btn.addEventListener('click', () => {
                        Array.from(slotsWrapper.children).forEach(b => b.className = b.className.replace('bg-goldLiquid text-obsidian border-goldLiquid', ''));
                        btn.classList.add('bg-goldLiquid', 'text-obsidian', 'border-goldLiquid');
                        if (selectedSlotInput) {
                            selectedSlotInput.value = slot.time;
                        }
                    });
                }
                slotsWrapper.appendChild(btn);
            });
        } catch (err) {
            slotsWrapper.innerHTML = `<span class="col-span-3 text-center text-xs text-red-500 uppercase font-bold">Failed to load openings. Please reload.</span>`;
        }
    });
}

function executeAsyncNetworkLookup(targetDate) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { time: "09:30 AM", available: true },
                { time: "11:00 AM", available: false },
                { time: "01:30 PM", available: true },
                { time: "03:00 PM", available: true },
                { time: "04:30 PM", available: false },
                { time: "06:00 PM", available: true }
            ]);
        }, 800);
    });
}

// 4. Secure Data Intake Form Submission Logic (Web3Forms API Integration)
function initSecureIntakeForm() {
    const form = document.getElementById('secure-appointment-form');
    const feedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('submit-btn');
    const btnLabel = document.getElementById('btn-label');
    const btnSpinner = document.getElementById('btn-spinner');
    const slotsContainer = document.getElementById('live-slots-container');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        submitBtn.disabled = true;
        if (btnLabel) btnLabel.textContent = "SENDING YOUR CONSULTATION REQUEST...";
        if (btnSpinner) btnSpinner.classList.remove('hidden');
        if (feedback) feedback.classList.add('hidden');

        // Web3Forms Setup: Apna data object banana
        const submissionParams = {
            // !!! IS KEY KO STEP 1 KE BAAD APNI KEY SE REPLACE KAREIN !!!
            access_key: "YOUR_ACCESS_KEY_HERE", 
            name: document.getElementById('user_name').value,
            email: document.getElementById('user_email').value,
            booking_date: document.getElementById('booking_date').value,
            selected_time: document.getElementById('selected-slot-time').value || "No time selected",
            skin_concern: document.getElementById('skin_concern').value,
            message: document.getElementById('message').value,
            subject: "New Appointment from AURA Clinic Portal"
        };

        const API_ENDPOINT = "https://api.web3forms.com/submit"; 

        try {
            const response = await fetch(API_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(submissionParams)
            });

            const result = await response.json(); 

            if (response.ok && result.success) {
                if (feedback) {
                    feedback.className = "text-center text-xs font-bold p-4 bg-transparent border border-goldLiquid text-goldLiquid block uppercase tracking-widest";
                    feedback.innerHTML = `<i class="fa-solid fa-square-check mr-2"></i> REQUEST SENT SUCCESSFULLY. WE WILL EMAIL YOU SHORTLY.`;
                }
                form.reset();
                if (slotsContainer) slotsContainer.classList.add('hidden');
            } else {
                throw new Error(result.message || "Submission failed");
            }
        } catch (error) {
            if (feedback) {
                feedback.className = "text-center text-xs font-bold p-4 bg-transparent border border-red-500 text-red-500 block uppercase tracking-widest";
                feedback.innerHTML = `<i class="fa-solid fa-circle-exclamation mr-2"></i> SUBMISSION FAILED. PLEASE TRY AGAIN LATER.`;
            }
            console.error("Gateway transmission failure log:", error);
        } finally {
            submitBtn.disabled = false;
            if (btnLabel) btnLabel.textContent = "SUBMIT CONSULTATION REQUEST";
            if (btnSpinner) btnSpinner.classList.add('hidden');
        }
    });
}

function initMobileNav() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btn && menu) {
        btn.addEventListener('click', () => menu.classList.toggle('hidden'));
    }
}