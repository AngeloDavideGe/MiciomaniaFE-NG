import { Directive } from '@angular/core';

@Directive({
  selector: '[rightContent]',
  standalone: true,
})
export class RightContentDirective {}

@Directive({
  selector: '[centerContent]',
  standalone: true,
})
export class CenterContentDirective {}

@Directive({
  selector: '[leftContent]',
  standalone: true,
})
export class LeftContentDirective {}
