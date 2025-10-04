import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ValidationFeedbackDirective } from '../../directives/validation-feedback.directive';

@Component({
  selector: 'app-registration-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ValidationFeedbackDirective],
  templateUrl: './registration-form.component.html',
  styleUrl: './registration-form.component.scss'
})
export class RegistrationFormComponent {
  registrationForm: FormGroup;
  genderOptions = ['Male', 'Female', 'Prefer Not to Say'];

  constructor(private fb: FormBuilder) {
    this.registrationForm = this.createForm();
  }

  private createForm(): FormGroup {
    return this.fb.group({
      firstName: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(5)
      ]],
      lastName: ['', [
        Validators.maxLength(10)
      ]],
      age: ['', [
        Validators.required,
        Validators.min(17),
        Validators.max(20)
      ]],
      email: ['', [
        Validators.required,
        Validators.email
      ]],
      gender: ['', [
        Validators.required
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(6)
      ]],
      confirmPassword: ['', [
        Validators.required
      ]],
      terms: [false, [
        Validators.requiredTrue
      ]]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  private passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');

    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    } else {
      if (confirmPassword?.errors?.['passwordMismatch']) {
        delete confirmPassword.errors['passwordMismatch'];
        if (Object.keys(confirmPassword.errors).length === 0) {
          confirmPassword.setErrors(null);
        }
      }
    }

    return null;
  }

  onSubmit() {
    if (this.registrationForm.valid) {
      console.log('Form submitted:', this.registrationForm.value);
      // Handle form submission here
    } else {
      // Mark all fields as touched to show validation errors
      this.registrationForm.markAllAsTouched();
    }
  }

  // Helper methods to check field validity
  isFieldInvalid(fieldName: string): boolean {
    const field = this.registrationForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.registrationForm.get(fieldName);
    if (!field || !field.errors || !field.touched) {
      return '';
    }

    const errors = field.errors;

    switch (fieldName) {
      case 'firstName':
        if (errors['required']) return 'First name is required';
        if (errors['minlength'] || errors['maxlength']) return 'First name must be exactly 5 characters';
        break;
      case 'lastName':
        if (errors['maxlength']) return 'Last name cannot exceed 10 characters';
        break;
      case 'age':
        if (errors['required']) return 'Age is required';
        if (errors['min']) return 'Age must be at least 17';
        if (errors['max']) return 'Age must be at most 20';
        break;
      case 'email':
        if (errors['required']) return 'Email is required';
        if (errors['email']) return 'Please enter a valid email format';
        break;
      case 'gender':
        if (errors['required']) return 'Gender is required';
        break;
      case 'password':
        if (errors['required']) return 'Password is required';
        if (errors['minlength']) return 'Password must be at least 6 characters';
        break;
      case 'confirmPassword':
        if (errors['required']) return 'Please confirm your password';
        if (errors['passwordMismatch']) return 'Passwords do not match';
        break;
      case 'terms':
        if (errors['required']) return 'You must agree to the terms and conditions';
        break;
    }

    return '';
  }
}
