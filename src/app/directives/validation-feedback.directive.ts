import { Directive, ElementRef, HostListener, Input, OnInit } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appValidationFeedback]',
  standalone: true
})
export class ValidationFeedbackDirective implements OnInit {
  @Input() appValidationFeedback: boolean = true;

  constructor(
    private el: ElementRef,
    private control: NgControl
  ) {}

  ngOnInit() {
    this.updateValidationState();
  }

  @HostListener('blur')
  onBlur() {
    this.updateValidationState();
  }

  @HostListener('input')
  onInput() {
    if (this.control.touched) {
      this.updateValidationState();
    }
  }

  private updateValidationState() {
    const element = this.el.nativeElement;
    
    if (this.control.invalid && this.control.touched) {
      // Add red border classes
      element.classList.add('border-red-500', 'focus:border-red-500');
      element.classList.remove('border-gray-300', 'focus:border-blue-500');
    } else {
      // Remove red border classes and restore default
      element.classList.remove('border-red-500', 'focus:border-red-500');
      element.classList.add('border-gray-300', 'focus:border-blue-500');
    }
  }
}
