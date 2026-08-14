// ================================
// AUTH CHECK
// ================================

const email = localStorage.getItem("loggedInUser");

if (!email) {
    window.location.href = "index.html";
}

let user = JSON.parse(localStorage.getItem(email));

if (!user) {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}

// ================================
// UPDATE BALANCE DISPLAY
// ================================

function updateBalance() {

    const balanceElement =
        document.getElementById("balance");

    if (balanceElement) {

        balanceElement.innerText =
            new Intl.NumberFormat(
                "en-PH",
                {
                    style: "currency",
                    currency: "PHP"
                }
            ).format(user.balance);

    }

}

updateBalance();

// ================================
// SAVE USER
// ================================

function saveUser() {

    localStorage.setItem(
        email,
        JSON.stringify(user)
    );

}

// ================================
// PH DATE/TIME
// ================================

function getPHDateTime() {

    return new Date().toLocaleString(
        "en-PH",
        {
            timeZone: "Asia/Manila",
            dateStyle: "medium",
            timeStyle: "short"
        }
    );

}

// ================================
// CASH IN
// ================================

function cashIn() {

    const amount =
        Number(
            document.getElementById("amount").value
        );

    if (!amount || amount <= 0) {

        alert("Please enter a valid amount.");

        return;

    }

    user.balance += amount;

    user.transactions.push({

        id: "TXN-" + Date.now(),

        type: "Cash In",

        amount: amount,

        status: "Completed",

        date: getPHDateTime()

    });

    saveUser();

    alert(
        "Successfully added " +
        new Intl.NumberFormat(
            "en-PH",
            {
                style: "currency",
                currency: "PHP"
            }
        ).format(amount)
    );

    window.location.href =
        "dashboard.html";

}

// ================================
// SEND MONEY
// ================================

function sendMoney() {

    const receiver =
        document.getElementById("receiver")
        .value.trim();

    const amount =
        Number(
            document.getElementById("amount").value
        );

    if (!receiver) {

        alert(
            "Please enter recipient name."
        );

        return;

    }

    if (!amount || amount <= 0) {

        alert(
            "Please enter a valid amount."
        );

        return;

    }

    if (amount > user.balance) {

        alert(
            "Insufficient balance."
        );

        return;

    }

    user.balance -= amount;

    user.transactions.push({

        id: "TXN-" + Date.now(),

        type: "Send Money",

        receiver: receiver,

        amount: amount,

        status: "Completed",

        date: getPHDateTime()

    });

    saveUser();

    alert(
        "Successfully sent " +
        new Intl.NumberFormat(
            "en-PH",
            {
                style: "currency",
                currency: "PHP"
            }
        ).format(amount)
    );

    window.location.href =
        "dashboard.html";

}

// ================================
// LIVE CLOCK (OPTIONAL)
// ================================

function updatePHTime() {

    const clock =
        document.getElementById("phTime");

    if (!clock) return;

    clock.innerText =
        new Date().toLocaleString(
            "en-PH",
            {
                timeZone: "Asia/Manila",
                dateStyle: "full",
                timeStyle: "medium"
            }
        );

}

setInterval(updatePHTime, 1000);
updatePHTime();