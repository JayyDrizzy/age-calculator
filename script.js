// =========================
// GET HTML ELEMENTS
// =========================

const birthdateInput = document.getElementById("birthdate");

const ageForm = document.getElementById("ageForm");

const yearsElement = document.getElementById("years");
const monthsElement = document.getElementById("months");
const daysElement = document.getElementById("days");

const result = document.getElementById("result");

const errorMessage = document.getElementById("errorMessage");


// =========================
// CREATE DATEPICKER
// =========================

const picker = datepicker(birthdateInput, {

    // Do not allow future dates
    maxDate: new Date(),

    // Format the selected date
    formatter: (input, date) => {

        const day = String(date.getDate()).padStart(2, "0");

        const month = String(date.getMonth() + 1).padStart(2, "0");

        const year = date.getFullYear();

        input.value = day + "/" + month + "/" + year;
    }

});


// =========================
// HIDE RESULT AT START
// =========================

result.style.display = "none";


// =========================
// FORM SUBMISSION
// =========================

ageForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();


    // Clear previous error
    errorMessage.textContent = "";


    // Hide previous result
    result.style.display = "none";


    // =========================
    // CHECK IF DATE WAS SELECTED
    // =========================

    if (birthdateInput.value === "") {

        errorMessage.textContent =
            "Please select your date of birth.";

        return;
    }


    // =========================
    // GET DATE PARTS
    // =========================

    const parts = birthdateInput.value.split("/");

    const day = Number(parts[0]);

    const month = Number(parts[1]);

    const year = Number(parts[2]);


    // =========================
    // CREATE LUXON DATE
    // =========================

    const birthDate = luxon.DateTime.fromObject({

        year: year,

        month: month,

        day: day

    });


    // Get today's date
    const today = luxon.DateTime.now().startOf("day");


    // =========================
    // VALIDATE DATE
    // =========================

    if (!birthDate.isValid) {

        errorMessage.textContent =
            "Please enter a valid date.";

        return;
    }


    // =========================
    // CHECK FUTURE DATE
    // =========================

    if (birthDate > today) {

        errorMessage.textContent =
            "Your birthdate cannot be in the future.";

        return;
    }


    // =========================
    // CALCULATE AGE
    // =========================

    const difference = today.diff(
        birthDate,
        ["years", "months", "days"]
    ).toObject();


    // =========================
    // DISPLAY AGE
    // =========================

    yearsElement.textContent =
        Math.floor(difference.years);

    monthsElement.textContent =
        Math.floor(difference.months);

    daysElement.textContent =
        Math.floor(difference.days);


    // =========================
    // SHOW RESULT
    // =========================

    result.style.display = "block";

});