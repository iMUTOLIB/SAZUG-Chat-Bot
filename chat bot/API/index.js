/* ---------- Helpers ---------- */

function escapeHTML(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Turns plain-text URLs into clickable links and \n into line breaks
function formatBotText(text) {
    return escapeHTML(text)
        .replace(
            /(https?:\/\/[^\s<]*[^\s<.,!?;:])/g,
            '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
        )
        .replace(/\n/g, "<br>");
}

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function normalize(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s']/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

// Keyword matching:
//  "fee"     -> matches the exact word "fee"
//  "fee*"    -> matches words starting with "fee" (fees, feeding...)
//  "exam card" -> matches the exact phrase
function keywordMatches(message, keyword) {
    const prefix = keyword.endsWith("*");
    const clean = prefix ? keyword.slice(0, -1) : keyword;
    const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = prefix ? "\\b" + escaped + "\\w*" : "\\b" + escaped + "\\b";
    return new RegExp(pattern).test(message);
}

/* ---------- Knowledge base ---------- */

const PORTAL_URL = "https://basug.safsrms.com/";
const WEBSITE_URL = "https://www.sazu.edu.ng/";

const greetingReplies = [
    "Hello! 😊 Welcome to the SAZUG Assistant. How may I help you today?",
    "Hi there! 👋 Great to see you. What would you like to know about the university?",
    "Hey! Hope you're doing well. Ask me anything about SAZUG."
];

const topics = [
    {
        keywords: ["admission*", "apply", "application", "applying", "admit*", "entry requirement*", "requirement*", "jamb", "post utme", "utme", "direct entry"],
        response: "Admissions are open. Visit the Admissions Office or apply through the university website " + WEBSITE_URL
    },
    {
        keywords: ["course*", "program*", "degree*", "undergraduate", "postgraduate", "department*", "faculty", "faculties", "what can i study", "study"],
        response: "We offer undergraduate and postgraduate programs in Science, Business, Arts, and more. For the full list of faculties, departments and programs, visit " + WEBSITE_URL
    },
    {
        keywords: ["fee*", "tuition", "payment*", "pay", "school fees", "cost", "how much"],
        response: "Tuition fees vary by program. Please visit the Fees Office or check the university website " + WEBSITE_URL
    },
    {
        keywords: ["scholarship*", "bursary", "financial aid", "grant*", "funding"],
        response: "For information on scholarships, bursaries and financial support, please visit the Student Affairs Office or check the university website " + WEBSITE_URL
    },
    {
        keywords: ["library", "libraries", "book*", "reading room"],
        response: "The university library operates from 8:00 AM to 4:00 PM Monday to Saturday."
    },
    {
        keywords: ["hostel*", "accommodation", "lodge", "lodging", "housing", "dormitory", "dorm", "off campus", "off-campus", "caretaker"],
        response: "Hostel accommodation is available. Applications can be submitted through the Student Affairs Office. Or kindly visit any trustworthy caretaker for hostel accommodation at off-campus. BEWARE OF FRAUDSTERS!!!"
    },
    {
        keywords: ["contact*", "email", "phone", "call", "reach", "number", "address", "location", "where is", "located", "directions"],
        response: "You can contact the university via email: info@basug.edu or phone: +234 901 161 7070.\nWebsite: " + WEBSITE_URL
    },
    {
        keywords: ["exam card", "exam pass", "examination card", "exam slip"],
        response: "You can obtain your exam card from the Examinations Office or contact your Course Representative. Make sure to bring your ID."
    },
    {
        keywords: ["result*", "exam result*", "grade*", "gpa", "cgpa", "score*", "transcript*"],
        response: "You can check your exam results at the Examinations Office or through the university portal, visit " + PORTAL_URL + "\nFor transcripts, please contact the Examinations/Records Office."
    },
    {
        keywords: ["course registration", "register course*", "register for course*", "register*", "registration", "enrollment", "enrolment", "enroll*", "enrol*"],
        response: "You can register for courses at the Student Affairs Office or through the university portal, visit " + PORTAL_URL
    },
    {
        keywords: ["time table", "timetable", "exam*", "examination*", "schedule", "lecture time*", "class time*"],
        response: "Check the exam timetable at the faculty notice board or through the university official website, visit " + WEBSITE_URL
    },
    {
        keywords: ["id", "student id", "id card", "identity card", "identification", "matric card"],
        response: "You can obtain your student ID card from the Student Affairs Office. Make sure to bring your admission letter and a valid ID."
    },
    {
        keywords: ["portal", "login", "log in", "sign in", "password", "forgot password", "student portal"],
        response: "You can access the student portal at " + PORTAL_URL + "\nIf you have login or password problems, please contact the ICT/Student Affairs Office."
    },
    {
        keywords: ["matriculation", "matric", "orientation", "new student*", "fresher*", "freshers"],
        response: "Information about orientation and matriculation is announced to new students through the Student Affairs Office, faculty notice boards and the university website " + WEBSITE_URL
    },
    {
        keywords: ["calendar", "resumption", "resume", "session", "semester", "holiday*", "vacation", "break"],
        response: "For the academic calendar, resumption dates and holidays, please check the university website " + WEBSITE_URL + " or the faculty notice board."
    },
    {
        keywords: ["clearance", "graduat*", "convocation", "certificate*", "final year", "nysc"],
        response: "For clearance, graduation, convocation and certificate enquiries, please visit the Registry or your Faculty Office. Updates are also posted on " + WEBSITE_URL
    },
    {
        keywords: ["deferment", "defer", "change of course", "change course", "change of program*", "transfer", "withdraw*"],
        response: "Requests for deferment, withdrawal, transfer or change of course should be made at the Registry or the Student Affairs Office. Please bring a written application."
    },
    {
        keywords: ["health", "clinic", "medical", "sick", "hospital", "nurse", "doctor"],
        response: "The university provides health services for students. Please visit the University Health Centre/Clinic. In an emergency, contact security or the Student Affairs Office immediately."
    },
    {
        keywords: ["sport*", "club*", "society", "societies", "social", "event*", "student union", "sug", "extracurricular"],
        response: "Students can take part in sports, clubs and societies. For details on activities and the Student Union, please visit the Student Affairs Office."
    },
    {
        keywords: ["wifi", "wi-fi", "internet", "ict", "network", "computer lab"],
        response: "For internet access, ICT services and computer labs, please contact the university ICT Unit or the Student Affairs Office."
    },
    {
        keywords: ["security", "safe*", "report", "complaint*", "fraud*", "scam*"],
        response: "Your safety matters. Report any security issue or complaint to the Student Affairs Office or university security. BEWARE OF FRAUDSTERS! Only make payments through official university channels."
    },
    {
        keywords: ["about", "university", "sazu", "sazug", "school", "history", "tell me about"],
        response: "SAZUG is a university offering undergraduate and postgraduate programs in Science, Business, Arts and more. Learn more on the official website " + WEBSITE_URL
    },
    {
        keywords: ["what can you do", "help", "who are you", "your name", "what are you", "menu"],
        response: "I'm the SAZUG Assistant 🤖. You can ask me about admissions, courses, fees, scholarships, library, hostels, exams, results, course registration, student ID, the portal, health services, graduation and contact information."
    }
];

const greetingKeywords = [
    "hello", "hi", "hey", "hy", "howdy", "greetings", "good morning",
    "good afternoon", "good evening", "good day", "good night", "what's up",
    "whats up", "wassup", "sup", "how far", "how are you", "how are you doing",
    "how do you do", "how's it going", "hows it going"
];

const thanksKeywords = ["thanks", "thank you", "thank", "thx", "appreciate", "cheers"];
const byeKeywords = ["bye", "goodbye", "see you", "see ya", "later", "take care"];

/* ---------- Bot logic ---------- */

function getBotResponse(rawMessage) {
    const message = normalize(rawMessage);

    if (message === "") {
        return "Please type a question and I'll be happy to help.";
    }

    // Score every topic: longer (multi-word) keyword matches score higher
    let bestTopic = null;
    let bestScore = 0;

    for (const topic of topics) {
        let score = 0;
        for (const keyword of topic.keywords) {
            if (keywordMatches(message, keyword)) {
                score += keyword.replace("*", "").split(" ").length;
            }
        }
        if (score > bestScore) {
            bestScore = score;
            bestTopic = topic;
        }
    }

    const isGreeting = greetingKeywords.some(k => keywordMatches(message, k));
    const isThanks = thanksKeywords.some(k => keywordMatches(message, k));
    const isBye = byeKeywords.some(k => keywordMatches(message, k));

    // A real question wins; add a friendly opener if they also greeted
    if (bestTopic) {
        return (isGreeting ? "Hello! 😊 " : "") + bestTopic.response;
    }

    if (isGreeting) {
        if (keywordMatches(message, "how are you") || keywordMatches(message, "how are you doing") || keywordMatches(message, "how far")) {
            return "I'm doing great, thank you for asking! 😊 What do you  bring to my desk today?";
        }
        return pickRandom(greetingReplies);
    }

    if (isThanks) {
        return "You're very welcome! 😊 Feel free to ask if you need anything else.";
    }

    if (isBye) {
        return "Goodbye! 👋 Have a wonderful day, and feel free to come back anytime.";
    }

    return "I'm sorry, I don't have specific information on that yet. 😕 You can ask about admissions, courses, fees, library, hostel, exams, results, course registration or contact details.\nOr reach the university directly: info@basug.edu | +234 901 161 7070 | " + WEBSITE_URL;
}

/* ---------- Chat UI ---------- */

function addMessage(chatBox, html, type) {
    const div = document.createElement("div");
    div.className = "message " + type;
    div.innerHTML = html;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");
    if (!input || !chatBox) return;

    const userText = input.value.trim();
    if (userText === "") return;

    // Escaped, so user input can never inject HTML
    addMessage(chatBox, escapeHTML(userText), "user");
    input.value = "";

    const response = getBotResponse(userText);

    setTimeout(() => {
        addMessage(chatBox, formatBotText(response), "bot");
    }, 500);
}

// Press Enter to send
document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("userInput");
    if (input) {
        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                sendMessage();
            }
        });
    }
});