import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Contact } from './shared/models/interfaces/contact.interface';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators} from '@angular/forms';
import { FilterContactsPipesPipe } from './pipes/filter-contacts-pipes-pipe';
import { Card } from "./shared/components/card/card";
import { Navbar } from "./shared/components/navbar/navbar";
import { CommonModule } from '@angular/common';
import { SortPipe } from './pipes/sort-pipe';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SortPipe, CommonModule, FormsModule, ReactiveFormsModule, FontAwesomeModule, FilterContactsPipesPipe, Card, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  searchTerm = '';
  searchTermFavourites = '';
  sortOrder: 'asc' | 'desc' = 'asc';
  favsortOrder: 'asc' | 'desc' = 'asc';


  contactList = [{
    id: 1,
    name: 'John Doe',
    phonenumber: 1234567890,
    email: 'YyTbG@example.com',
    favourite: false
  }]; 

  contactForm: FormGroup;
  editContactForm: FormGroup;
  editingContactId: number | null = null;
  deleteId: number | null = null;

  constructor(private formBuilder: FormBuilder) {
    const localStoragecontactList = localStorage.getItem('contactList');

    if(localStoragecontactList){
      this.contactList = JSON.parse(localStoragecontactList);
    }

    this.contactForm = this.formBuilder.group({
      id: [this.contactList.length + 1],
      name: ['', Validators.required],
      phonenumber: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      favourite: false,
    });

     this.editContactForm = this.formBuilder.group({
      id: [this.contactList.length + 1],
      name: ['', Validators.required],
      phonenumber: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      favourite: false,
    });
  }

  public addContact(){
    
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched(); // highlights errors
      return;
    }
    const newContact: Contact = this.contactForm.getRawValue();
    newContact.id = this.contactList.length + 1;

    this.contactList.push(newContact);
    localStorage.setItem('contactList', JSON.stringify(this.contactList));
    
    this.contactForm.reset();

    const modal = document.getElementById('new_contact_modal') as HTMLDialogElement;
    modal?.close();

  }

  public markAsFavouriteContact(id: number) {
    this.contactList = this.contactList.map(contact => {
      if (contact.id === id) {
        return { ...contact, favourite: !contact.favourite }; 
      }
      return contact;
    });
    localStorage.setItem('contactList', JSON.stringify(this.contactList));
  }

  public openEditContact(contact: Contact) {
    this.editingContactId = contact.id;
    this.editContactForm.patchValue(contact); 
    const modal = document.getElementById('edit_contact_modal') as HTMLDialogElement;
    modal?.showModal();
  }

  public updateContact() {

    if (this.editContactForm.invalid) {
      this.editContactForm.markAllAsTouched(); // highlights errors
      return;
    }
    if (this.editingContactId !== null) {
      this.contactList = this.contactList.map(contact =>
      contact.id === this.editingContactId ? { ...contact, ...this.editContactForm.getRawValue() } : contact
    );

    localStorage.setItem('contactList', JSON.stringify(this.contactList));

    this.editingContactId = null;

    this.editContactForm.reset();

    const modal = document.getElementById('edit_contact_modal') as HTMLDialogElement;
    modal?.close();
  }
  }

  openDeleteModal(id: number) {
    this.deleteId = id;
    (document.getElementById('delete_modal') as HTMLDialogElement).showModal();
  }

  public deleteContactModal() {
  if (this.deleteId !== null) {
    this.contactList = this.contactList.filter(c => c.id !== this.deleteId);
    localStorage.setItem('contactList', JSON.stringify(this.contactList));
    this.deleteId = null;
  }
  (document.getElementById('delete_modal') as HTMLDialogElement).close();
}


}
