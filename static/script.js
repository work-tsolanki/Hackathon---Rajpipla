// Basic helpers
const $ = (sel) => document.querySelector(sel);

// Update year
document.getElementById("yearLabel").textContent = new Date().getFullYear();

/* NAV MOBILE TOGGLE */
const navToggle = $("#nav-toggle");
const navMobile = $("#nav-mobile");
navToggle &&
  navToggle.addEventListener("click", () => {
    navMobile.classList.toggle("show");
    navToggle.classList.toggle("open");
  });
// close mobile nav when a link is clicked
navMobile &&
  navMobile.addEventListener("click", (e) => {
    if (e.target.tagName === "A") navMobile.classList.remove("show");
  });

/* LIGHTBOX */
function openLightbox(el) {
  let src =
    el.dataset && el.dataset.src
      ? el.dataset.src
      : el.getAttribute
      ? el.getAttribute("data-src")
      : null;
  if (!src) {
    const img = el.querySelector("img");
    src = img ? img.src : null;
  }
  if (!src) return;
  const lb = $("#lightbox");
  const lbImg = $("#lightbox-img");
  lbImg.src = src;
  lb.style.display = "flex";
  lb.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  const lb = $("#lightbox");
  lb.style.display = "none";
  lb.setAttribute("aria-hidden", "true");
  $("#lightbox-img").src = "";
  document.body.style.overflow = "";
}
// close on esc or background click
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});
$("#lightbox") &&
  $("#lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

/* SCROLL ANIMATION using IntersectionObserver */
const appearEls = document.querySelectorAll(
  ".fade-in, .stagger, .gallery-item, .museum-item, .history-card, .palace-detail, .modern-card, .fac-card, .contact-detail, .form-card"
);
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        // if staggered, delay a little
        if (entry.target.classList.contains("stagger")) {
          entry.target.style.transitionDelay =
            Array.from(document.querySelectorAll(".stagger")).indexOf(
              entry.target
            ) *
              80 +
            "ms";
        }
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
appearEls.forEach((el) => io.observe(el));

/* CONTACT FORM (local simulation) */
const contactForm = $("#contact-form");
const toast = $("#toast");
function showToast(msg, time = 3000) {
  toast.textContent = msg;
  toast.style.display = "block";
  setTimeout(() => {
    toast.style.opacity = "1";
  }, 10);
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => (toast.style.display = "none"), 350);
  }, time);
}
function resetForm() {
  contactForm.reset();
  showToast("Form reset");
}

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    if (!name || !email || !message) {
      showToast("Please fill all fields");
      return;
    }
    // Simulate send:
    showToast("Message sent — thank you!");
    contactForm.reset();
  });
}

/* LANGUAGE SWITCH — simple dictionary */

const translations = {
  en: {
    "nav.home": "Home",
    "nav.history": "History",
    "nav.palace": "Palace",
    "nav.museum": "Museum",
    "nav.feedback": "Feedback",
    "nav.contact": "Contact",

    "hero.title": "Rajpipla State & Rajvant Palace",
    "hero.subtitle": "A Royal Legacy Since 1340",
    "hero.cta": "Explore Heritage",

    "history.title": "History of Rajpipla State",
    "history.subtitle": "Stories, rulers and the legacy through centuries",

    "palace.title": "Rajvant Palace",
    "palace.subtitle": "Architecture, interiors and the sprawling estate",
    "palace.built.title": "Built in 1915",
    "palace.built.desc":
      "The magnificent 7-acre Vijayraj Palace Complex stands as a testament to royal grandeur and architectural excellence.",
    "palace.architecture.title": "European Mansion Style",
    "palace.architecture.desc":
      "Romanesque dome, Classical columns, Greek capitals and Gothic arches blend beautifully here.",
    "palace.interiors.title": "Royal Interiors",
    "palace.interiors.desc":
      "Original furniture and museum rooms preserve the authentic royal lifestyle and cultural heritage.",

    "museum.title": "Museum Collection",
    "museum.subtitle": "Discover priceless artifacts and treasures",

    "contact.title": "Contact & Location",
    "contact.address.title": "Address",
    "contact.address.text":
      "Vijay Palace, Rajpipla - 393 145, Dist. Narmada (Gujarat), India",
    "contact.phone.title": "Phone",
    "contact.email.title": "Email",
    "contact.checkout.title": "Check-out Time",
    "contact.checkout.time": "10:00 AM",
    "contact.form.name": "Your Name",
    "contact.form.email": "Email",
    "contact.form.message": "Message",
    "contact.form.submit": "Send Message",
    "contact.form.reset": "Reset",
  },

  hi: {
    "nav.home": "होम",
    "nav.history": "इतिहास",
    "nav.palace": "महल",
    "nav.museum": "संग्रहालय",
    "nav.feedback": "प्रतिक्रिया",
    "nav.contact": "संपर्क",

    "hero.title": "राजपिपला राज्य और राजवंत पैलेस",
    "hero.subtitle": "1340 से शाही विरासत",
    "hero.cta": "विरासत देखें",

    "history.title": "राजपिपला राज्य का इतिहास",
    "history.subtitle": "सदियों से कहानियाँ, शासक और विरासत",

    "palace.title": "राजवंत पैलेस",
    "palace.subtitle": "वास्तुकला, आंतरिक सज्जा और विशाल संपत्ति",
    "palace.built.title": "1915 में निर्मित",
    "palace.built.desc":
      "भव्य 7-एकड़ विजयराज पैलेस परिसर शाही भव्यता और वास्तुशिल्प उत्कृष्टता का प्रतीक है।",
    "palace.architecture.title": "यूरोपीय हवेली शैली",
    "palace.architecture.desc":
      "रोमनेस्क गुंबद, शास्त्रीय स्तंभ, ग्रीक शीर्ष और गॉथिक मेहराब खूबसूरती से मिश्रित हैं।",
    "palace.interiors.title": "शाही आंतरिक सज्जा",
    "palace.interiors.desc":
      "मूल फर्नीचर और संग्रहालय कक्ष प्रामाणिक शाही जीवनशैली और सांस्कृतिक विरासत को संरक्षित करते हैं।",

    "museum.title": "संग्रहालय संग्रह",
    "museum.subtitle": "अनमोल कलाकृतियाँ और खजाने खोजें",

    "contact.title": "संपर्क और स्थान",
    "contact.address.title": "पता",
    "contact.address.text":
      "विजय पैलेस, राजपिपला - 393 145, जिला नर्मदा (गुजरात), भारत",
    "contact.phone.title": "फोन",
    "contact.email.title": "ईमेल",
    "contact.checkout.title": "चेक-आउट समय",
    "contact.checkout.time": "सुबह 10:00 बजे",
    "contact.form.name": "आपका नाम",
    "contact.form.email": "ईमेल",
    "contact.form.message": "संदेश",
    "contact.form.submit": "संदेश भेजें",
    "contact.form.reset": "रीसेट",
  },

  gu: {
    "nav.home": "હોમ",
    "nav.history": "ઇતિહાસ",
    "nav.palace": "પેલેસ",
    "nav.museum": "સંગ્રહાલય",
    "nav.feedback": "પ્રતિસાદ",
    "nav.contact": "સંપર્ક",

    "hero.title": "રાજપીપળા રાજ્ય અને રાજવંત પેલેસ",
    "hero.subtitle": "૧૩૪૦થી રાજાશાહી વારસો",
    "hero.cta": "વારસો જાણો",

    "history.title": "રાજપીપળા રાજ્યનો ઇતિહાસ",
    "history.subtitle": "સદીઓથી વાર્તાઓ, શાસકો અને વારસો",

    "palace.title": "રાજવંત પેલેસ",
    "palace.subtitle": "વાસ્તુકલા, આંતરિક સજાવટ અને વિશાળ મિલ્કત",
    "palace.built.title": "૧૯૧૫ માં બાંધવામાં આવ્યું",
    "palace.built.desc":
      "ભવ્ય ૭ એકરનો વિજયરાજ પેલેસ કોમ્પ્લેક્સ શાહી ભવ્યતા અને સ્થાપત્યની ઉત્તમતા દર્શાવે છે.",
    "palace.architecture.title": "યુરોપિયન મૅન્શન શૈલી",
    "palace.architecture.desc":
      "રોમનેસ્ક ગુંબજ, શાસ્ત્રીય થાંભલા, ગ્રીક કેપિટલ્સ અને ગોથિક આર્ચીસ સુંદર રીતે ભળે છે.",
    "palace.interiors.title": "શાહી આંતરિક",
    "palace.interiors.desc":
      "મૂળ ફર્નિચર અને મ્યુઝિયમ રૂમ પ્રામાણિક રાજાશાહી જીવનશૈલી અને સાંસ્કૃતિક વારસો સાચવે છે.",

    "museum.title": "સંગ્રહાલય સંગ્રહ",
    "museum.subtitle": "અનમોલ પ્રાચીન વસ્તુઓ અને ખજાનો શોધો",

    "contact.title": "સંપર્ક અને સ્થાન",
    "contact.address.title": "સરનામું",
    "contact.address.text":
      "વિજય પેલેસ, રાજપીપળા - 393 145, જિલ્લા નર્મદા (ગુજરાત), ભારત",
    "contact.phone.title": "ફોન",
    "contact.email.title": "ઇમેઇલ",
    "contact.checkout.title": "ચેક-આઉટ સમય",
    "contact.checkout.time": "સવારના ૧૦:૦૦ વાગ્યે",
    "contact.form.name": "તમારું નામ",
    "contact.form.email": "ઇમેઇલ",
    "contact.form.message": "સંદેશ",
    "contact.form.submit": "સંદેશ મોકલો",
    "contact.form.reset": "રીસેટ",
  },
};

// function to switch language
function updateLanguage(lang) {
  document.querySelectorAll("[data-translate]").forEach((el) => {
    const key = el.getAttribute("data-translate");
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
}

// dropdown listeners
document.getElementById("language-select").addEventListener("change", (e) => {
  updateLanguage(e.target.value);
});
document
  .getElementById("language-select-mobile")
  .addEventListener("change", (e) => {
    updateLanguage(e.target.value);
  });

// default English
updateLanguage("en");

const data = {
  food: [
    {
      title: "Traditional Thali",
      img: "https://via.placeholder.com/200x120?text=Thali",
      desc: "A wholesome Gujarati thali.",
      details: "Full description about Rajpipla's traditional thali.",
    },
    {
      title: "Street Snacks",
      img: "https://via.placeholder.com/200x120?text=Snacks",
      desc: "Famous street food snacks.",
      details: "Detailed info about street snacks in Rajpipla.",
    },
  ],
  festival: [
    {
      title: "Harshiddhi mata Temple",
      img: "static/Images_of_content/shri-harsiddhi-mataji-mandir-at-rajpipla-iii.webp",
      desc: "The dance festival of Gujarat.",
      details:
        "harshidi mata temple in Rajpipla is celebrated with Garba and festivities.",
    },
  ],
  places: [
    {
      title: "Zarwani Waterfalls:",
      img: "static/places_to_visit/Zarwani-waterfall.jpg",
      desc: "A royal heritage palace.",
      details:
        " Eco-tourism and trekking spot inside Shoolpaneshwar Sanctuary.",
    },
    {
      title: "Junaraj (Old Capital):",
      img: "static/places_to_visit/junaraj.jpg",
      desc: "A royal heritage palace.",
      details: " Explore ruins of palaces and temples; great for treks",
    },
    {
      title: "Karjan Dam:",
      img: "static/places_to_visit/karjanDam.jpg",
      desc: "A royal heritage palace.",
      details: " (~30 km) Ideal for scenic views, bird-watching, and picnics. ",
    },
    {
      title: "Statue of Unity (Kevadia):",
      img: "static/places_to_visit/15-The-Statue-of-Unity-A-Tribute-to-Unity-and-Heritage.jpg",
      desc: "A natural retreat.",
      details: " (~25 km) World’s tallest statue with multiple attractions. .",
    },
    {
      title: "Karjan Dam:",
      img: "static/places_to_visit/narmadaGhat.png",
      desc: "A natural retreat.",
      details: "  (~30 km) Ideal for scenic views, bird-watching, and picnics.",
    },
    {
      title: "Ninai Waterfall:",
      img: "static/places_to_visit/NinaiWaterfalls.jpg",
      desc: "A natural retreat.",
      details: " Less crowded waterfall for nature lovers and photographers.",
    },
    {
      title: "Sardar Sarovar Dam: ",
      img: "static/places_to_visit/sardarSarovar.avif",
      desc: "A natural retreat.",
      details: "Engineering marvel near Statue of Unity. ",
    },
    {
      title: "Shoolpaneshwar Wildlife Sanctuary: ",
      img: "static/places_to_visit/ShoolpaneshwarWildlife.jpg",
      desc: "A natural retreat.",
      details: "Home to leopards, sloth bears, hyenas, and bird species. ",
    },
    {
      title: "Van Kavach Garden (Vadiya Palace Grounds):",
      img: "static/places_to_visit/vanKavach.jpg",
      desc: "A natural retreat.",
      details: "  Landscaped escape for family walks.",
    },
  ],
};

function openPopup(type) {
  document.getElementById("popup").style.display = "flex";
  document.getElementById("popup-title").innerText =
    type.charAt(0).toUpperCase() + type.slice(1);
  const grid = document.getElementById("popup-grid");
  grid.innerHTML = "";
  data[type].forEach((item, index) => {
    let div = document.createElement("div");
    div.classList.add("sub-card");
    div.innerHTML = `
          <img src="${item.img}" alt="${item.title}">
          <p>${item.title}<br><small>${item.desc}</small></p>
        `;
    div.onclick = () => openDetailPopup(item);
    grid.appendChild(div);
  });
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function openDetailPopup(item) {
  document.getElementById("detail-popup").style.display = "flex";
  document.getElementById("detail-title").innerText = item.title;
  document.getElementById("detail-img").src = item.img;
  document.getElementById("detail-description").innerText = item.details;
}

function closeDetailPopup() {
  document.getElementById("detail-popup").style.display = "none";
}


/*second card css */



function openPopup1(type) {
  document.getElementById("popup").style.display = "flex";
  document.getElementById("popup-title").innerText =
    type.charAt(0).toUpperCase() + type.slice(1);
  const grid = document.getElementById("popup-grid");
  grid.innerHTML = "";
  data[type].forEach((item, index) => {
    let div = document.createElement("div");
    div.classList.add("sub-card");
    div.innerHTML = `
          <img src="${item.img}" alt="${item.title}">
          <p>${item.title}<br><small>${item.desc}</small></p>
        `;
    div.onclick = () => openDetailPopup1(item);
    grid.appendChild(div);
  });
}

function closeDetailPopup1() {
  document.getElementById("popup").style.display = "none";
}

function openDetailPopup1(item) {
  document.getElementById("detail-popup").style.display = "flex";
  document.getElementById("detail-title").innerText = item.title;
  document.getElementById("detail-img").src = item.img;
  document.getElementById("detail-description").innerText = item.details;
}

function closeDetailPopup1() {
  document.getElementById("detail-popup").style.display = "none";
}

/* highlite*/
// Popup functionality
const highlightPopup = document.getElementById("highlightPopup");
const highlightPopupImage = document.getElementById("highlightPopupImage");
const highlightClose = document.getElementById("highlightClose");

document.querySelectorAll(".highlight-card").forEach((item) => {
  item.addEventListener("click", () => {
    const src = item.getAttribute("data-src");
    highlightPopupImage.src = src;
    highlightPopup.style.display = "flex";
  });
});

highlightClose.addEventListener("click", () => {
  highlightPopup.style.display = "none";
});

// Close popup when clicking outside content
highlightPopup.addEventListener("click", (e) => {
  if (e.target === highlightPopup) {
    highlightPopup.style.display = "none";
  }
});

/* e-mail validation */

document
  .getElementById("feedbackForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    // Collect values
    const firstname = document.getElementById("firstname");
    const lastname = document.getElementById("lastname");
    const email = document.getElementById("email");
    const mobile = document.getElementById("mobile");
    const country = document.getElementById("country");
    const state = document.getElementById("state");
    const title = document.getElementById("title");
    const description = document.getElementById("description");

    // Reset previous error styles
    [
      firstname,
      lastname,
      email,
      mobile,
      country,
      state,
      title,
      description,
    ].forEach((el) => {
      el.style.borderColor = "#ccc";
    });

    let valid = true;
    let message = "";

    // Validation rules
    const nameRegex = /^[A-Za-z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^[0-9]{10,15}$/;

    if (!firstname.value.trim() || !nameRegex.test(firstname.value)) {
      valid = false;
      message += "⚠️ Enter a valid First Name (letters only).\n";
      firstname.style.borderColor = "red";
    }

    if (!lastname.value.trim() || !nameRegex.test(lastname.value)) {
      valid = false;
      message += "⚠️ Enter a valid Last Name (letters only).\n";
      lastname.style.borderColor = "red";
    }

    if (!emailRegex.test(email.value)) {
      valid = false;
      message += "⚠️ Enter a valid Email address.\n";
      email.style.borderColor = "red";
    }

    if (!mobileRegex.test(mobile.value)) {
      valid = false;
      message += "⚠️ Enter a valid Mobile No (10–15 digits).\n";
      mobile.style.borderColor = "red";
    }

    if (!country.value.trim()) {
      valid = false;
      message += "⚠️ Country is required.\n";
      country.style.borderColor = "red";
    }

    if (!state.value.trim()) {
      valid = false;
      message += "⚠️ State is required.\n";
      state.style.borderColor = "red";
    }

    if (!title.value.trim()) {
      valid = false;
      message += "⚠️ Please select a Title.\n";
      title.style.borderColor = "red";
    }

    if (!description.value.trim()) {
      valid = false;
      message += "⚠️ Description cannot be empty.\n";
      description.style.borderColor = "red";
    }

    // Show errors or success
    if (!valid) {
      alert(message);
      return;
    }

    // If valid
    alert("✅ Feedback submitted successfully!");
    this.reset();
  });

/* timeline  */

function scrollTimeline(direction) {
  const container = document.getElementById("timeline");
  const scrollAmount = 200; // px per click
  container.scrollBy({
    left: direction * scrollAmount,
    behavior: "smooth",
  });
}

/* FILTER GALLERY */

function filterGallery(category) {
  let items = document.querySelectorAll(".gallery-item");
  let buttons = document.querySelectorAll(".filter-buttons button");

  buttons.forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  items.forEach((item) => {
    if (category === "all" || item.classList.contains(category)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

//chat bot

const toggleBtn = document.querySelector(".chat-toggle");
const chatWindow = document.getElementById("chatWindow");
const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");
const closeBtn = document.getElementById("chatClose");

// Toggle open
toggleBtn.addEventListener("click", () => {
  chatWindow.style.display = "flex";
});

// Close button
closeBtn.addEventListener("click", () => {
  chatWindow.style.display = "none";
});


function addMessage(text, sender) {
  const chatMessages = document.getElementById("chatMessages");
  const msg = document.createElement("div");
  msg.classList.add("message", sender);

  // Replace *text* with <strong>text</strong>
  const formattedText = text
  .replace(/^\*\s+/gm, "• ") // Replace bullet markers
  .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
  .replace(/\*(.*?)\*/g, "<strong>$1</strong>")
  .replace(/\n/g, "<br>");

  msg.innerHTML = formattedText; // Use innerHTML to render <strong>
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 🔽 Your sendMessage function can now call addMessage safely
async function sendMessage() {
  console.log("SendMessage triggered"); // DEBUG
  const userInput = document.getElementById("userInput");
  const text = userInput.value.trim();
  if (text === "") return;

  addMessage(text, "user"); // ✅ Now works
  userInput.value = "";

  try {
    const response = await fetch("/ask_gemini", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: text }),
    });
    console.log("Fetch sent");
    const data = await response.json();
    console.log("Response:", data);
    addMessage(data.reply, "bot");
  } catch (err) {
    console.error("Fetch error:", err);
    addMessage("Sorry, there was an error 😔", "bot");
  }
}
/* Weather API Call */

async function updateWeather() {
  try {
    const res = await fetch("/weather"); // Calls your Flask API
    const data = await res.json();

    if (data.error) throw new Error(data.error);

    document.getElementById("weather-text").textContent =
      `${data.city}: ${data.temperature}°C`;
    document.getElementById(
      "weather-icon"
    ).src = `https://openweathermap.org/img/wn/02d.png`;
    document.getElementById("weather-icon").alt = data.description;
  } catch (err) {
    console.error(err);
    document.getElementById("weather-text").textContent = "Weather unavailable";
  }
}

/* Google Places API Call */

async function openPopup(type) {
  const popup = document.getElementById("popup");
  const popupGrid = document.getElementById("popup-grid");
  const popupTitle = document.getElementById("popup-title");

  popupTitle.textContent = type === "food" ? "Nearby Food Courts" : "Details";
  popupGrid.innerHTML = "<p>Loading...</p>";
  popup.style.display = "flex";

  if (type === "food") {
    try {
      const res = await fetch("/places"); 
      const data = await res.json();

      console.log("Places API Data:", data);

      if (!data.places || data.places.length === 0) {
        popupGrid.innerHTML = "<p>No food courts found.</p>";
        return;
      }

      popupGrid.innerHTML = "";

      data.places.forEach((place) => {
        let photoUrl = place.photo_url;

        // Use static image if photo URL contains "No+Image"
        if (photoUrl && photoUrl.includes("text=No+Image")) {
          photoUrl = "/static/no_image_icon.png"; // your local static image
        }

        const card = document.createElement("div");
        card.className = "sub-card";
        card.style.cursor = "pointer";

        // On click, open Google Maps location using full maps_url from backend
        card.onclick = () => {
          if (place.maps_url) {
            window.open(place.maps_url, "_blank");
          }
        };

        card.innerHTML = `
          <img src="${photoUrl}" alt="${place.name}">
          <p><strong>${place.name}</strong><br>${place.address || ''}<br>
          ⭐ ${place.rating || 'N/A'}</p>
        `;
        popupGrid.appendChild(card);
      });
    } catch (err) {
      console.error(err);
      popupGrid.innerHTML = "<p>Unable to load food courts.</p>";
    }
  }
}

// Close popup
function closePopup() {
  document.getElementById("popup").style.display = "none";
}


updateWeather();
