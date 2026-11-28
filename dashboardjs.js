// =========================
// 1. DATA
// =========================

// fine for each late day
var finePerDay = 5;

// books list
var books = [
    { title: "Clean Code", author: "Robert Martin", category: "Programming", quantity: 5 },
    { title: "The Alchemist", author: "Paulo Coelho", category: "Novel", quantity: 8 },
    { title: "Atomic Habits", author: "James Clear", category: "Self Help", quantity: 6 },
    { title: "Sapiens", author: "Yuval Harari", category: "History", quantity: 4 }
];

// borrowed books list
var borrowed = [
    { member: "Ahmed Ali", title: "Clean Code", dueDate: "2026-11-20", daysLate: 8, returned: false },
    { member: "Sara Hassan", title: "Sapiens", dueDate: "2026-11-25", daysLate: 3, returned: false },
    { member: "Omar Khaled", title: "Atomic Habits", dueDate: "2026-12-05", daysLate: 0, returned: false }
];

// -1 means we are adding a new book
// any other number is the index of the book we are updating
var editIndex = -1;


// =========================
// 2. SHOW BOOKS
// =========================

function showBooks() {
    var table = document.getElementById("booksTable");
    table.innerHTML = "";

    for (var i = 0; i < books.length; i++) {
        table.innerHTML +=
            "<tr>" +
            "<td>" + (i + 1) + "</td>" +
            "<td>" + books[i].title + "</td>" +
            "<td>" + books[i].author + "</td>" +
            "<td>" + books[i].category + "</td>" +
            "<td>" + books[i].quantity + "</td>" +
            "<td>" +
            "<button class='btn btn-small btn-blue' onclick='editBook(" + i + ")'>Edit</button> " +
            "<button class='btn btn-small btn-red' onclick='deleteBook(" + i + ")'>Delete</button>" +
            "</td>" +
            "</tr>";
    }
}


// =========================
// 3. ADD / UPDATE BOOK
// =========================

function saveBook() {
    var title = document.getElementById("title").value;
    var author = document.getElementById("author").value;
    var category = document.getElementById("category").value;
    var quantity = Number(document.getElementById("quantity").value);

    // check that all fields are filled
    if (title == "" || author == "" || category == "" || quantity < 1) {
        alert("Please fill all fields");
        return;
    }

    var book = {
        title: title,
        author: author,
        category: category,
        quantity: quantity
    };

    if (editIndex == -1) {
        // add new book
        books.push(book);
        alert("Book added");
    } else {
        // update old book
        books[editIndex] = book;
        alert("Book updated");
    }

    clearForm();
    showBooks();
    updateCards();
}


// =========================
// 4. EDIT BOOK
// =========================

function editBook(index) {
    // put the book data in the form
    document.getElementById("title").value = books[index].title;
    document.getElementById("author").value = books[index].author;
    document.getElementById("category").value = books[index].category;
    document.getElementById("quantity").value = books[index].quantity;

    editIndex = index;

    document.getElementById("formTitle").innerHTML = "Update Book";
    document.getElementById("saveBtn").innerHTML = "Update Book";
    document.getElementById("cancelBtn").style.display = "inline-block";
}


// =========================
// 5. DELETE BOOK
// =========================

function deleteBook(index) {
    var sure = confirm("Delete this book?");

    if (sure == true) {
        books.splice(index, 1);
        showBooks();
        updateCards();
    }
}


// =========================
// 6. OVERDUE BOOKS
// =========================

function showOverdue() {
    var table = document.getElementById("overdueTable");
    table.innerHTML = "";

    for (var i = 0; i < borrowed.length; i++) {

        // show only books that are late and not returned
        if (borrowed[i].daysLate > 0 && borrowed[i].returned == false) {
            var fine = borrowed[i].daysLate * finePerDay;

            table.innerHTML +=
                "<tr>" +
                "<td>" + borrowed[i].member + "</td>" +
                "<td>" + borrowed[i].title + "</td>" +
                "<td>" + borrowed[i].dueDate + "</td>" +
                "<td>" + borrowed[i].daysLate + "</td>" +
                "<td>" + fine + " EGP</td>" +
                "<td><button class='btn btn-small btn-green' onclick='returnBook(" + i + ")'>Mark Returned</button></td>" +
                "</tr>";
        }
    }
}

function returnBook(index) {
    borrowed[index].returned = true;
    showOverdue();
    updateCards();
}


// =========================
// 7. DASHBOARD CARDS
// =========================

function updateCards() {
    var totalBooks = 0;
    var issued = 0;
    var overdue = 0;
    var fines = 0;

    // add all book quantities
    for (var i = 0; i < books.length; i++) {
        totalBooks = totalBooks + books[i].quantity;
    }

    // count issued books, overdue books and fines
    for (var j = 0; j < borrowed.length; j++) {
        if (borrowed[j].returned == false) {
            issued = issued + 1;

            if (borrowed[j].daysLate > 0) {
                overdue = overdue + 1;
                fines = fines + borrowed[j].daysLate * finePerDay;
            }
        }
    }

    document.getElementById("totalBooks").innerHTML = totalBooks;
    document.getElementById("totalIssued").innerHTML = issued;
    document.getElementById("totalOverdue").innerHTML = overdue;
    document.getElementById("totalFines").innerHTML = fines + " EGP";
}


// =========================
// 8. CLEAR FORM
// =========================

function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("category").value = "";
    document.getElementById("quantity").value = "";

    editIndex = -1;

    document.getElementById("formTitle").innerHTML = "Add New Book";
    document.getElementById("saveBtn").innerHTML = "Add Book";
    document.getElementById("cancelBtn").style.display = "none";
}


// =========================
// 9. BUTTONS
// =========================

document.getElementById("saveBtn").onclick = saveBook;
document.getElementById("cancelBtn").onclick = clearForm;

// menu button: show / hide the sidebar
document.getElementById("menuBtn").onclick = function () {
    var sidebar = document.getElementById("sidebar");

    if (sidebar.style.display == "none") {
        sidebar.style.display = "block";
    } else {
        sidebar.style.display = "none";
    }
};


// =========================
// 10. START
// =========================

showBooks();
showOverdue();
updateCards();