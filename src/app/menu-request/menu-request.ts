import {
  afterNextRender,
  Component,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { MENU } from '../content/menu';
import { SITE } from '../content/site';

type DishRow = FormGroup<{ category: FormControl<string>; dish: FormControl<string> }>;

export interface MenuRequestDetails {
  name: string;
  email: string;
  phone: string;
  guests: number;
  notes: string;
  dishes: { category: string; dish: string }[];
}

function text(...validators: ValidatorFn[]) {
  return new FormControl('', { nonNullable: true, validators });
}

@Component({
  selector: 'app-menu-request',
  imports: [ReactiveFormsModule],
  templateUrl: './menu-request.html',
  styleUrl: './menu-request.css',
})
export class MenuRequest {
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly summaryHeading = viewChild<ElementRef<HTMLElement>>('summaryHeading');

  protected readonly site = SITE;
  protected readonly menu = MENU;
  protected readonly request = signal<MenuRequestDetails | null>(null);

  protected readonly form = new FormGroup({
    dishes: new FormArray<DishRow>([this.newRow()]),
    name: text(Validators.required, Validators.pattern(/\S/)),
    email: text(Validators.required, Validators.email),
    phone: text(Validators.required, Validators.pattern(/^(?=(?:\D*\d){7,15}\D*$)[\d\s()+.x-]+$/i)),
    guests: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(1),
      Validators.pattern(/^\d+$/),
    ]),
    notes: text(),
  });

  protected get rows(): DishRow[] {
    return this.form.controls.dishes.controls;
  }

  protected dishesFor(row: DishRow): string[] {
    return this.menu.find((c) => c.name === row.controls.category.value)?.dishes ?? [];
  }

  /** True when another row already has this dish, so it can't be picked twice. */
  protected isTaken(row: DishRow, dish: string): boolean {
    const category = row.controls.category.value;
    return this.rows.some(
      (r) => r !== row && r.controls.category.value === category && r.controls.dish.value === dish,
    );
  }

  protected categoryChanged(row: DishRow): void {
    const { category, dish } = row.controls;
    dish.reset();
    // A disabled control skips validation, so an untouched row never blocks the form.
    if (category.value) dish.enable();
    else dish.disable();
  }

  protected addRow(): void {
    this.form.controls.dishes.push(this.newRow());
    this.focusAfterRender(() =>
      this.host.nativeElement.querySelector<HTMLElement>(`#category-${this.rows.length - 1}`),
    );
  }

  protected removeRow(index: number): void {
    this.form.controls.dishes.removeAt(index);
    if (this.rows.length === 0) this.form.controls.dishes.push(this.newRow());
    this.focusAfterRender(() => this.host.nativeElement.querySelector<HTMLElement>('#add-dish'));
  }

  protected showError(name: 'name' | 'email' | 'phone' | 'guests'): boolean {
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.host.nativeElement
        .querySelector<HTMLElement>('input.ng-invalid, select.ng-invalid')
        ?.focus();
      return;
    }

    const { dishes, guests, ...details } = this.form.getRawValue();
    // TODO: send this to the server or an email service. Until then nothing leaves the browser,
    // and the summary in the template says so. Update that message when sending is connected.
    this.request.set({
      ...details,
      guests: Number(guests),
      dishes: dishes.filter((d) => d.dish),
    });
    this.focusAfterRender(() => this.summaryHeading()?.nativeElement);
  }

  protected edit(): void {
    this.request.set(null);
    this.focusAfterRender(() => this.host.nativeElement.querySelector<HTMLElement>('#category-0'));
  }

  private newRow(): DishRow {
    return new FormGroup({
      category: new FormControl('', { nonNullable: true }),
      dish: new FormControl(
        { value: '', disabled: true },
        { nonNullable: true, validators: Validators.required },
      ),
    });
  }

  private focusAfterRender(target: () => HTMLElement | null | undefined): void {
    afterNextRender({ read: () => target()?.focus() }, { injector: this.injector });
  }
}
