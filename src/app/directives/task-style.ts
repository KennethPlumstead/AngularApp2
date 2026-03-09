import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

// Directive that styles completed tasks differently
@Directive({
  selector: '[appTaskStyle]'
})
export class TaskStyleDirective implements OnChanges {
  // Receives true or false depending on completion status
  @Input() appTaskStyle: boolean = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  // Runs whenever the input value changes
  ngOnChanges(): void {
    if (this.appTaskStyle) {
      this.renderer.setStyle(this.el.nativeElement, 'text-decoration', 'line-through');
      this.renderer.setStyle(this.el.nativeElement, 'opacity', '0.6');
    } else {
      this.renderer.setStyle(this.el.nativeElement, 'text-decoration', 'none');
      this.renderer.setStyle(this.el.nativeElement, 'opacity', '1');
    }
  }
}
