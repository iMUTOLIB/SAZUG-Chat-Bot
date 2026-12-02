function sendMessage() {
    const input = document.getElementById("userInput");
    const userText = input.value.trim();

    if (userText === "") return;

    const chatBox = document.getElementById("chatBox");

    chatBox.innerHTML += `
        <div class="message user">${userText}</div>
    `;

    let response = getBotResponse(userText.toLowerCase());

    setTimeout(() => {
        chatBox.innerHTML += `
            <div class="message bot">${response}</div>
        `;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 500);

    input.value = "";
}

function getBotResponse(message) {

    if (message.includes("admission")) {
        return "Admissions are open. Visit the Admissions Office or apply through the university website https://www.sazu.edu.ng/";
    }

    if (message.includes("courses") || message.includes("program")) {
        return "We offer undergraduate and postgraduate programs in Science, Business, Arts, and more.";
    }

    if (message.includes("fee") || message.includes("tuition")) {
        return "Tuition fees vary by program. Please visit the Fees Office or check the university website https://www.sazu.edu.ng/";
    }

    if (message.includes("library")) {
        return "The university library operates from 8:00 AM to 4:00 PM Monday to Saturday.";
    }

    if (message.includes("hostel") || message.includes("accommodation") || message.includes("lodge")) {
        return "Hostel accommodation is available. Applications can be submitted through the Student Affairs Office. Or kindly visit any trustworthy caretaker for hostel accommodation at off-campus. BEWARE OF FRAUDSTERS!!!.";
    }

    if (message.includes("contact")) {
        return "You can contact the university via email: info@basug.edu or phone: +234 901 161 7070.";
    }

    if (message.includes("hello") || message.includes("hi")) {
        return "Hello! How may I help you today?";
    }
    if (message.includes("exam card") || message.includes("exam pass")) {
        return "You can obtain your exam card from the Examinations Office or contact your Course Representative. Make sure to bring your ID.";
    }
    if (message.includes("result")) {
        return "You can check your exam results at the Examinations Office or through the university portal, visit https://basug.safsrms.com/.";
    }
    if (message.includes("course registration") || message.includes("register course") || message.includes("enrollment")) {
        return "You can register for courses at the Student Affairs Office or through the university portal, visit https://basug.safsrms.com/.";
    }
    if (message.includes("Time table") || message.includes("exam")) {
        return "check the exam timetable at the faculty notice board or through the university official website, visit  https://sazu.edu.ng/.";
    }
    if (message.includes("ID") || message.includes("student ID") || message.includes("identity card")|| message.includes("id card")) {
        return "You can obtain your student ID card from the Student Affairs Office. Make sure to bring your admission letter and a valid ID.";
    }

    return "Sorry, I don't have information about that question right now. Please ask about admissions, courses, fees, library, hostel, or contact information.";
}