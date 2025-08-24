import { Pipe, PipeTransform } from '@angular/core';
import { Contact } from '../shared/models/interfaces/contact.interface';

@Pipe({
  name: 'sort',
  pure: false
})
export class SortPipe implements PipeTransform {

  transform(contactList: Contact[], order: 'asc' | 'desc' = 'asc'): Contact[] {
    
    if (!contactList) return [];
    
    return [...contactList].sort((a, b) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();

      if (nameA < nameB) return order === 'asc' ? -1 : 1;
      if (nameA > nameB) return order === 'asc' ? 1 : -1;
      return 0;
    });

  }

}
