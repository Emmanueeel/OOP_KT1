abstract class Publisher {
    protected title: string;
    protected author: string;
    protected pubYear: number;
    protected copies: number;

    constructor(title: string, author: string, pubYear: number, copies: number) {
        this.title = title;
        this.author = author;
        this.pubYear = pubYear;
        this.copies = copies;
    }

    getTitle(): string {
        return this.title;
    }
    setTitle(title: string): void {
        this.title = title;
    }
    getAuthor(): string {
        return this.author;
    }
    setAuthor(author: string): void {
        this.author = author;
    }
    getPubYear(): number {
        return this.pubYear;
    }
    setPubYear(pubYear: number): void {
        this.pubYear = pubYear;
    }
    getCopies(): number {
        return this.copies;
    }
    setCopies(copies: number): void {
        this.copies = copies;
    }
}

class Book extends Publisher {
    private pages: number;

    constructor(title: string, author: string, pubYear: number, copies: number, pages: number) {
        super(title, author, pubYear, copies);
        this.pages = pages;
    }

    getPages(): number {
        return this.pages;
    }
    setPages(pages: number): void {
        this.pages = pages;
    }
}

class Magazine extends Publisher {
    private issue: number;

    constructor(title: string, author: string, pubYear: number, copies: number, issue: number) {
        super(title, author, pubYear, copies);
        this.issue = issue;
    }

    getIssue(): number {
        return this.issue;
    }
    setIssue(issue: number): void {
        this.issue = issue;
    }
}

interface Reception {
    delivery(): void;
    receive(): void;
}

class BookWReception extends Book implements Reception {
    constructor(title: string, author: string, pubYear: number, copies: number, pages: number) {
        super(title, author, pubYear, copies, pages);
    }

    delivery(): void {
        if (this.getCopies() > 0) { 
            this.setCopies(this.getCopies() - 1);
            console.log("Выдана книга " + this.getTitle() + " Осталось экземпляров: " + this.getCopies());
        } else {
            console.log("Книга " + this.getTitle() + " недоступна для выдачи");
        }
    }

    receive(): void {
        this.setCopies(this.getCopies() + 1); 
        console.log("Книга " + this.getTitle() + " возвращена. Осталось экземпляров: " + this.getCopies());
    }
}

class MagazineReception extends Magazine implements Reception {
    constructor(title: string, author: string, pubYear: number, copies: number, issue: number) {
        super(title, author, pubYear, copies, issue);
    }

    delivery(): void {
        if (this.getCopies() > 0) { 
            this.setCopies(this.getCopies() - 1); 
            console.log("Выдан журнал " + this.getTitle() + " Осталось экземпляров: " + this.getCopies());
        } else {
            console.log("Журнал " + this.getTitle() + " недоступен для выдачи");
        }
    }

    receive(): void {
        this.setCopies(this.getCopies() + 1);
        console.log("Журнал " + this.getTitle() + " возвращён. Осталось экземпляров: " + this.getCopies());
    }
}

class Reader {
    private firstName: string;
    private lastName: string;
    private items: (Publisher & Reception)[] = [];
    private static MAX_ITEMS = 7;

    constructor(firstName: string, lastName: string) {
        this.firstName = firstName;
        this.lastName = lastName;
    }

    getFirstName(): string {
        return this.firstName;
    }
    setFirstName(firstName: string): void {
        this.firstName = firstName;
    }
    getLastName(): string {
        return this.lastName;
    }
    setLastName(lastName: string): void {
        this.lastName = lastName;
    }
    getItems(): (Publisher & Reception)[] {
        return this.items;
    }

    delivery(item: Publisher & Reception): void {
        if (this.items.length < Reader.MAX_ITEMS && item.getCopies() > 0) {
            item.delivery();
            this.items.push(item);
            console.log(this.firstName + " " + this.lastName + " получил(а) " + item.getTitle());
        } else if (this.items.length >= Reader.MAX_ITEMS) {
            console.log(this.firstName + " " + this.lastName + " не может получить больше изданий");
        } else {
            console.log("Нет доступных для выдачи:(");
        }
    }

    receive(item: Publisher & Reception): void {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            item.receive();
            this.items.splice(index, 1);
            console.log(this.firstName + " " + this.lastName + " вернул(а) " + item.getTitle());
        } else {
            console.log(this.firstName + " " + this.lastName + " не имеет " + item.getTitle());
        }
    }
}

class Library {
    private publications: Publisher[] = [];

    addPublication(publication: Publisher): void {
        this.publications.push(publication);
        console.log("Издание " + publication.getTitle() + " добавлено");
    }

    removePublication(publication: Publisher): void { 
        const index = this.publications.indexOf(publication);
        if (index !== -1) {
            this.publications.splice(index, 1);
            console.log("Издание " + publication.getTitle() + " удалено");
        } else {
            console.log("Издание " + publication.getTitle() + " не найдено");
        }
    }

    listPublications(): void {
        console.log("Список изданий в библиотеке: ");
        for (const publication of this.publications) {
            console.log("- " + publication.getTitle() + " (" + publication.getCopies() + " экземпляров)");
        }
    }
}


const library = new Library();
const book1 = new BookWReception("Токийский зодиак", "Содзи Симада", 1981, 1, 350);
const magazine1 = new MagazineReception("Мурзилка", "Андоросенко Татьяна", 2021, 3, 5);

library.addPublication(book1);
library.addPublication(magazine1);

const reader1 = new Reader("Алёна", "Хомякова");

library.listPublications();
reader1.delivery(book1);
reader1.delivery(magazine1);
library.listPublications();
reader1.receive(magazine1);
library.listPublications();