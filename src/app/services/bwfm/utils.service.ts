import { EventEmitter, Injectable, Output } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UtilsService {
  @Output() done: EventEmitter<any> = new EventEmitter<any>();

  constructor() {}

  get WindowRef(): any {
    return window;
  }

  toTitleCase(str) {
    if (str) {
      return str.charAt(0).toUpperCase() + str.substr(1).toLowerCase();
    }
  }

  getUserId(fullName) {
    const nameObj = this.getNameParts(fullName);
    console.log('nameObj=', nameObj);
    if (nameObj.lastName) {
      return `${nameObj.firstName}.${nameObj.lastName}`.toLowerCase();
    } else {
      return nameObj.firstName.toLowerCase();
    }
  }

  getNameParts(fullName) {
    if (fullName) {
      const cleanName = fullName.trim().toLowerCase();
      if (cleanName) {
        const nameParts = cleanName.match(/\b(\w+)\b/g);
        console.log('nameParts=', nameParts, nameParts.length);
        switch (nameParts.length) {
          case 0:
            return {};
          case 1:
            return { firstName: this.toTitleCase(nameParts[0]) };
          case 2:
            return { firstName: this.toTitleCase(nameParts[0]), lastName: this.toTitleCase(nameParts[1]) };
          case 3:
            return { firstName: this.toTitleCase(nameParts[0]), lastName: this.toTitleCase(nameParts[2]), middleName: this.toTitleCase(nameParts[1]) };
          case 4:
            return {
              firstName: this.toTitleCase(nameParts[1]),
              lastName: this.toTitleCase(nameParts[3]),
              middleName: this.toTitleCase(nameParts[2]),
              title: this.toTitleCase(nameParts[0]),
            };
          default:
            return {
              firstName: this.toTitleCase(nameParts[1]),
              lastName: this.toTitleCase(nameParts[3]),
              middleName: this.toTitleCase(nameParts[2]),
              title: this.toTitleCase(nameParts[0]),
            };
        }
      }
    }
    return {};
  }

  /**
   * create slug
   * @param str some_string => SOME_STRING
   */
  getSlug(str: string) {
    return str.toUpperCase().replace(/[\W_]+/g, '_');
  }

  get GetRandomString(): any {
    return (Math.random() * new Date().getTime()).toString(36).replace(/\./g, '');
  }

  get GetUniqueNumber(): any {
    const newId = new Date().getTime().toString(36).replace(/\./g, '');
    console.log('newId=', newId);
    return newId;
  }

  get IsMobile(): boolean {
    const width = window.innerWidth;
    if (width <= 768) {
      return true;
    } else if (width > 768 && width <= 992) {
      return false;
    } else {
      return false;
    }
  }

  copyToClipBoard(msg) {
    const selBox = document.createElement('textarea');
    selBox.style.position = 'fixed';
    selBox.style.left = '0';
    selBox.style.top = '0';
    selBox.style.opacity = '0';
    selBox.value = msg;
    document.body.appendChild(selBox);
    selBox.focus();
    selBox.select();
    document.execCommand('copy');
    document.body.removeChild(selBox);
  }

  /**
   * Used for generating the password
   * @param {int} len length of string
   * @param {int} strength complexity
   */
  getRand(len = 8, strength) {
    let text = '';
    for (let i = 0; i < len; i++) {
      text += strength.charAt(Math.floor(Math.random() * strength.length));
    }
    return text;
  }

  getPasswordC1(len = 8) {
    let strength = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890';
    return this.getRand(len, strength);
  }

  getPasswordC2(len) {
    let strength = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890abcdefghijklmnopqrstuvwxyz';
    return this.getRand(len, strength);
  }

  getPasswordC3(len) {
    let strength = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890abcdefghijklmnopqrstuvwxyz&%$#@';
    return this.getRand(len, strength);
  }

  getPasswordC4(len) {
    let strength = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890abcdefghijklmnopqrstuvwxyz*&^%$#@!~`';
    return this.getRand(len, strength);
  }
}
