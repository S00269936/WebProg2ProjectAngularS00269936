import { AbstractControl, ValidationErrors } from '@angular/forms';

export function passwordMatch(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value; //makes sure both fields are the same
  const confirmPassword = control.get('confirmPassword')?.value; //ditto
  return password === confirmPassword ? null : { passwordMismatch: true };
}
//abstract control is the form group that contains the password and confirm password fields.
// It checks if the values of the two fields match. If they do, it returns null (no error). 
//If they don't, it returns an object with a key of 'passwordMismatch' and a value of true (mening error).