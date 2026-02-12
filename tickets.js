console.log("JavaScript loaded!");
console.log("Hamburger:", document.querySelector(".hamburger"));
console.log("Nav Menu:", document.querySelector(".nav-menu"));


const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const dropdown = document.querySelector(".dropdown");

// As soon as you click on the hamburger we want to activate the class that is going to turn this to an x.
// And also a class that is going to show you the menu
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
})

// Handle dropdown clicks
document.querySelectorAll(".nav-link").forEach(n => {
    n.addEventListener("click", (e) => {
        // If it's the dropdown link on mobile, toggle the dropdown
        if (window.innerWidth <= 768 && n.parentElement.classList.contains('dropdown')) {
            e.preventDefault();
            dropdown.classList.toggle('active');
        } else if (!n.parentElement.classList.contains('dropdown')) {
            // When we click on a regular nav link, close the menu
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        }
    })
})

// Close menu when clicking on a dropdown link
document.querySelectorAll(".dropdown-link").forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        dropdown.classList.remove("active");
    });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        if (dropdown) {
            dropdown.classList.remove("active");
        }
    }
});

// Seat data
const allSeats = [
    {
        id: 1,
        name: "Norra",
        section: 1,
        row: 1,
        price: 150,
        reduced: 75,
    },
    {
        id: 233,
        name: "Norra övre",
        section: 2,
        row: 3,
        price: 175,
        reduced: 88,
    },
    {
        id: 377,
        name: "Östra",
        section: 1,
        row: 1,
        price: 275,
        reduced: 88,
    },
    {
        id: 453,
        name: "Östra",
        section: 2,
        row: 2,
        price: 265,
        reduced: 88,
    },
    {
        id: 276,
        name: "Familjeläktaren",
        section: 1,
        row: 1,
        price: 125,
        reduced: 88,
    },
    {
        id: 345,
        name: "Familjeläktaren",
        section: 1,
        row: 3,
        price: 115,
        reduced: 88,
    },
    {
        id: 678,
        name: "Västra",
        section: 1,
        row: 1,
        price: 245,
        reduced: 88,
    },
    {
        id: 876,
        name: "Västra",
        section: 2,
        row: 3,
        price: 245,
        reduced: 88,
    },
]

// Get all btns and menus
const northBtn = document.querySelector(".north-btn");
const eastBtn = document.querySelector(".east-btn");
const westBtn = document.querySelector(".west-btn");
const familyBtn = document.querySelector(".family-btn");

const northMenu = document.querySelector(".north-menu");
const eastMenu = document.querySelector(".east-menu");
const westMenu = document.querySelector(".west-menu");
const familyMenu = document.querySelector(".family-menu");

// Separate filter functions for each department
function getTicketsByNorth() {
    return allSeats.filter(seat =>
        seat.name.toLowerCase().startsWith("norra")
    );
}

function getTicketsByEast() {
    return allSeats.filter(seat =>
        seat.name.toLowerCase().startsWith("östra")
    );

}

function getTicketsByWest() {
    return allSeats.filter(seat =>
        seat.name.toLowerCase().startsWith("västra")
    );
}

function getTicketsByFamily() {
    return allSeats.filter(seat =>
        seat.name.toLowerCase().startsWith("familje")
    );
}

// Function to populate tickets
function populateTickets(menu, seats) {
    const ul = menu.querySelector("ul");

    if (seats.length === 0) {
        ul.innerHTML = '<li><p style="color: white; text-align: center;">Inga platser tillgängliga</p></li>';
        return;
    }

    ul.innerHTML = seats.map(seat => `
        <li>
            <div class="ticket-item">
                <div class="ticket-info">
                    <span class="ticket-name">${seat.name}</span>
                    <span class="ticket-details">Sektion ${seat.section}, Rad ${seat.row}, Plats ${seat.id}</span>
                </div>
                <div class="ticket-pricing">
                    <div class="price-group">
                        <input type="checkbox" id="adult-${seat.id}" class="ticket-checkbox" data-seat="${seat.id}" data-price="${seat.price}" data-type="vuxen">
                        <label for="adult-${seat.id}">
                            <span class="price-label">Vuxen:</span>
                            <span class="ticket-price">${seat.price} kr</span>
                        </label>
                    </div>
                    <div class="price-group">
                        <input type="checkbox" id="reduced-${seat.id}" class="ticket-checkbox" data-seat="${seat.id}" data-price="${seat.reduced}" data-type="reducerad">
                        <label for="reduced-${seat.id}">
                            <span class="price-label">Reducerad:</span>
                            <span class="ticket-price-reduced">${seat.reduced} kr</span>
                        </label>
                    </div>
                </div>
            </div>
        </li>
    `).join('');
}

// Function to hide all menus
function hideAllMenus() {
    northMenu.style.display = "none";
    eastMenu.style.display = "none";
    westMenu.style.display = "none";
    familyMenu.style.display = "none";
}

//Button event listeners - each department has its own clear logic
northBtn.addEventListener("click", () => {
    if (northMenu.style.display === "block") {
        northMenu.style.display = "none";
    } else {
        hideAllMenus();
        const seats = getTicketsByNorth();
        populateTickets(northMenu, seats);
        northMenu.style.display = "block";
    }
});

eastBtn.addEventListener("click", () => {
    if (eastMenu.style.display === "block") {
        eastMenu.style.display = "none";
    } else {
        hideAllMenus();
        const seats = getTicketsByEast();
        populateTickets(eastMenu, seats);
        eastMenu.style.display = "block";
    }
});

westBtn.addEventListener("click", () => {
    if (westMenu.style.display === "block") {
        westMenu.style.display = "none";
    } else {
        hideAllMenus();
        const seats = getTicketsByWest();
        populateTickets(westMenu, seats);
        westMenu.style.display = "block";
    }
});

familyBtn.addEventListener("click", () => {
    if (familyMenu.style.display === "block") {
        familyMenu.style.display = "none";
    } else {
        hideAllMenus();
        const seats = getTicketsByFamily();
        populateTickets(familyMenu, seats);
        familyMenu.style.display = "block";
    }
});

// Handle ticket checkbox selections
document.addEventListener("change", (e) => {
    if (e.target.classList.contains("ticket-checkbox")) {
        const seatNumber = e.target.dataset.seat;
        const price = e.target.dataset.price;
        const ticketType = e.target.dataset.type;
        const seat = allSeats.find(s => s.id == seatNumber);

        if (e.target.checked && seat) {
            console.log(`Ticket selected: ${seat.name}, Seat ${seatNumber}, Type: ${ticketType}, Price: ${price} kr`);
            // Add the ticket to a cart here
        } else {
            console.log(`Ticket deselected: Seat ${seatNumber}`);
            // Add remove
        }

    }
});

// hide all menus on load
hideAllMenus();

// Close ticket menus when clicking outside
document.addEventListener("click", (e) => {
    // Check if click is outside all ticket menus and not on a ticket button
    const isTicketBtn = e.target.closest('.north-btn, .east-btn, .west-btn, .family-btn');
    const isInsideTicketMenu = e.target.closest('.north-menu, .east-menu, .west-menu, .family-menu');

    if (!isTicketBtn && !isInsideTicketMenu) {
        hideAllMenus();
    }
});


