export const initialBooks = [
  {
    id: 1,
    title: "Война и мир",
    author: "Лев Толстой",
    genre: "Роман",
    year: 1869,
    isbn: "978-5-389-07464-0",
    status: "available",
    createdAt: "2024-01-15"
  },
  {
    id: 2,
    title: "Преступление и наказание",
    author: "Фёдор Достоевский",
    genre: "Роман",
    year: 1866,
    isbn: "978-5-699-91763-0",
    status: "borrowed",
    createdAt: "2024-01-10"
  },
  {
    id: 3,
    title: "Мастер и Маргарита",
    author: "Михаил Булгаков",
    genre: "Роман",
    year: 1967,
    isbn: "978-5-17-067842-0",
    status: "available",
    createdAt: "2024-01-20"
  }
];

export const initialReaders = [
  {
    id: 1,
    name: "Иван Иванов",
    email: "ivan@mail.com",
    phone: "+7 (999) 123-45-67",
    membershipDate: "2023-12-01",
    active: true
  },
  {
    id: 2,
    name: "Мария Петрова",
    email: "maria@mail.com",
    phone: "+7 (999) 987-65-43",
    membershipDate: "2024-01-05",
    active: true
  }
];

export const initialBorrows = [
  {
    id: 1,
    bookId: 2,
    readerId: 1,
    borrowDate: "2024-01-25",
    returnDate: null,
    status: "active"
  }
];