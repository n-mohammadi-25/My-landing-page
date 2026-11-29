const books = [
    {
        title: "The Quiet Harbor",
        author: "Elena Marsh",
        category: "Fiction",
        price: "$14.99",
        image: "images/books/the-quiet-harbor.svg",
        alt: "Cover of The Quiet Harbor: a sailboat at sunset",
        description: "A lighthouse keeper's daughter finds a letter that changes her small seaside town forever."
    },
    {
        title: "A Summer of Small Things",
        author: "Noah Bell",
        category: "Fiction",
        price: "$12.50",
        image: "images/books/a-summer-of-small-things.svg",
        alt: "Cover of A Summer of Small Things: a bright sun",
        description: "Three friends, one long vacation and the little moments they will remember for life."
    },
    {
        title: "Midnight on Maple Street",
        author: "Clara Reed",
        category: "Mystery",
        price: "$13.75",
        image: "images/books/midnight-on-maple-street.svg",
        alt: "Cover of Midnight on Maple Street: houses under a crescent moon",
        description: "When every light on one street goes out at midnight, a young neighbor starts asking questions."
    },
    {
        title: "The Glass Key",
        author: "Owen Hart",
        category: "Mystery",
        price: "$11.99",
        image: "images/books/the-glass-key.svg",
        alt: "Cover of The Glass Key: a large key",
        description: "A museum guard finds a key made of glass. It opens a door that nobody can find."
    },
    {
        title: "How the Ocean Works",
        author: "Dr. Mira Lane",
        category: "Science",
        price: "$18.00",
        image: "images/books/how-the-ocean-works.svg",
        alt: "Cover of How the Ocean Works: layered waves",
        description: "Tides, currents and deep-sea life explained in clear words with simple drawings."
    },
    {
        title: "Stars for Beginners",
        author: "Sam Ortiz",
        category: "Science",
        price: "$16.50",
        image: "images/books/stars-for-beginners.svg",
        alt: "Cover of Stars for Beginners: a golden star in a night sky",
        description: "Learn to find planets and star groups in the night sky. No telescope needed."
    },
    {
        title: "Your First Website",
        author: "Lina Park",
        category: "Technology",
        price: "$21.00",
        image: "images/books/your-first-website.svg",
        alt: "Cover of Your First Website: a browser window",
        description: "Build a real web page step by step with HTML and CSS, even if you have never coded before."
    },
    {
        title: "JavaScript Made Simple",
        author: "Ravi Shah",
        category: "Technology",
        price: "$24.99",
        image: "images/books/javascript-made-simple.svg",
        alt: "Cover of JavaScript Made Simple: curly braces",
        description: "Variables, functions and the DOM explained with small projects you can finish in one evening."
    },
    {
        title: "Pip and the Paper Boat",
        author: "Maya Cole",
        category: "Kids",
        price: "$8.99",
        image: "images/books/pip-and-the-paper-boat.svg",
        alt: "Cover of Pip and the Paper Boat: a paper boat on the sea",
        description: "A tiny paper boat sails across the puddle sea and meets some surprising friends."
    },
    {
        title: "The Little Cloud",
        author: "Jon Avery",
        category: "Kids",
        price: "$7.50",
        image: "images/books/the-little-cloud.svg",
        alt: "Cover of The Little Cloud: a smiling cloud",
        description: "A small cloud wants to be big and learns why every drop of rain matters."
    }
];

const navButton = document.querySelector(".nav-toggle");
const nav = document.querySelector("#main-navigation");

navButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav-open");
    navButton.setAttribute("aria-expanded", isOpen);
});

const navLinks = nav.querySelectorAll("a");
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("nav-open");
        navButton.setAttribute("aria-expanded", "false");
    });
});

const modal = document.querySelector("#book-modal");
const closeButton = document.querySelector("#modal-close");
const modalImage = document.querySelector("#modal-image");
const modalTitle = document.querySelector("#modal-title");
const modalAuthor = document.querySelector("#modal-author");
const modalCategory = document.querySelector("#modal-category");
const modalDescription = document.querySelector("#modal-description");
const modalPrice = document.querySelector("#modal-price");

function openModal(book) {
    modalImage.src = book.image;
    modalImage.alt = book.alt;
    modalTitle.textContent = book.title;
    modalAuthor.textContent = `by ${book.author}`;
    modalCategory.textContent = `Category: ${book.category}`;
    modalDescription.textContent = book.description;
    modalPrice.textContent = book.price;
    modal.showModal();
}

closeButton.addEventListener("click", () => {
    modal.close();
});

const bookGrid = document.querySelector("#book-grid");

function showBooks(category) {
    bookGrid.innerHTML = "";

    for (let book of books) {
        if (category === "All" || book.category === category) {
            const card = document.createElement("article");
            card.classList.add("book-card");

            const image = document.createElement("img");
            image.src = book.image;
            image.alt = book.alt;

            const title = document.createElement("h3");
            title.textContent = book.title;

            const author = document.createElement("p");
            author.textContent = book.author;

            const price = document.createElement("p");
            price.classList.add("price");
            price.textContent = book.price;

            const button = document.createElement("button");
            button.classList.add("button");
            button.type = "button";
            button.textContent = "Details";
            button.addEventListener("click", () => {
                openModal(book);
            });

            card.append(image, title, author, price, button);
            bookGrid.append(card);
        }
    }
}

const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((item) => {
            item.classList.remove("active");
        });
        button.classList.add("active");
        showBooks(button.textContent);
    });
});

const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
        const category = card.querySelector("h3").textContent;
        filterButtons.forEach((item) => {
            item.classList.toggle("active", item.textContent === category);
        });
        showBooks(category);
    });
});

showBooks("All");

const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const successMessage = document.querySelector(".success");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(input, message) {
    const error = document.querySelector(`#${input.id}-error`);
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name.length < 2) {
        showError(nameInput, "Please enter your name.");
        isValid = false;
    } else {
        showError(nameInput, "");
    }

    if (!emailPattern.test(email)) {
        showError(emailInput, "Example: name@mail.com");
        isValid = false;
    } else {
        showError(emailInput, "");
    }

    if (message.length < 10) {
        showError(messageInput, "Please write at least 10 characters.");
        isValid = false;
    } else {
        showError(messageInput, "");
    }

    if (isValid) {
        successMessage.hidden = false;
        form.reset();
    } else {
        successMessage.hidden = true;
    }
});
