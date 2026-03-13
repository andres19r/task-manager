import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function forbiddenWordsValidator(forbiddenWords: string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: string = control.value;
    const forbiddendWordsLower = forbiddenWords.map((word) => word.toLowerCase());

    if (!value) return null;

    const wordFound = value
      .split(' ')
      .find((word) => forbiddendWordsLower.includes(word.toLowerCase()));

    if (wordFound) {
      return {
        forbiddenWord: { value },
      };
    }

    return null;
  };
}
