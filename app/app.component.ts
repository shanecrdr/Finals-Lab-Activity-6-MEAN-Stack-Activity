import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'booksapp';
  readonly APIUrl = "http://localhost:5038/api/books/";
  books: any = [];


  isEditMode = false;
  currentEditId: any = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.refreshBooks();
  }

  refreshBooks() {
    this.http.get(this.APIUrl + 'GetBooks').subscribe(data => {
      this.books = data;
    });
  }

  addOrUpdateBook() {

    const titleInput = (<HTMLInputElement>document.getElementById("newBook"));
    const descInput = (<HTMLInputElement>document.getElementById("newDesc"));
    const priceInput = (<HTMLInputElement>document.getElementById("newPrice"));


    if (!titleInput.value || !descInput.value || !priceInput.value) {
      alert("Please fill in all fields! ✨");
      return;
    }

    const formData = new FormData();
    formData.append("title", titleInput.value);
    formData.append("description", descInput.value);
    formData.append("price", priceInput.value);

    if (this.isEditMode) {

      this.http.put(this.APIUrl + 'UpdateBook?id=' + this.currentEditId, formData).subscribe(data => {
        alert(data);
        this.cancelEdit();
        this.refreshBooks();
      });
    } else {

      this.http.post(this.APIUrl + 'AddBook', formData).subscribe(data => {
        alert(data);
        this.clearInputs();
        this.refreshBooks();
      });
    }
  }

  editBook(book: any) {
    this.isEditMode = true;
    this.currentEditId = book.id;


    (<HTMLInputElement>document.getElementById("newBook")).value = book.title;
    (<HTMLInputElement>document.getElementById("newDesc")).value = book.desc;
    (<HTMLInputElement>document.getElementById("newPrice")).value = book.price;


    window.scrollTo(0, 0);
  }

  cancelEdit() {
    this.isEditMode = false;
    this.currentEditId = null;
    this.clearInputs();
  }

  deleteBook(id: any) {
    if(confirm("Are you sure you want to delete this lovely book? ✨")) {
      this.http.delete(this.APIUrl + 'DeleteBook?id=' + id).subscribe(data => {
        alert(data);
        this.refreshBooks();
      });
    }
  }

  clearInputs() {
    (<HTMLInputElement>document.getElementById("newBook")).value = "";
    (<HTMLInputElement>document.getElementById("newDesc")).value = "";
    (<HTMLInputElement>document.getElementById("newPrice")).value = "";
  }
}
