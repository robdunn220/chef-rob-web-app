import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MENU } from '../content/menu';
import { MenuRequest } from './menu-request';

describe('MenuRequest', () => {
  let fixture: ComponentFixture<MenuRequest>;
  let page: HTMLElement;

  async function set(selector: string, value: string) {
    const field = page.querySelector<HTMLInputElement | HTMLSelectElement>(selector)!;
    field.value = value;
    field.dispatchEvent(new Event('input'));
    field.dispatchEvent(new Event('change'));
    await fixture.whenStable();
  }

  async function click(selector: string) {
    page.querySelector<HTMLElement>(selector)!.click();
    await fixture.whenStable();
  }

  async function fillDetails() {
    await set('#name', 'Sam');
    await set('#email', 'sam@example.com');
    await set('#phone', '(555) 555-0100');
    await set('#guests', '25');
  }

  const dishOptions = (row: number) =>
    [...page.querySelectorAll<HTMLOptionElement>(`#dish-${row} option`)].slice(1);

  beforeEach(async () => {
    fixture = TestBed.createComponent(MenuRequest);
    page = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('shows the dishes of the chosen category and clears the dish when it changes', async () => {
    expect(page.querySelector<HTMLSelectElement>('#dish-0')!.disabled).toBe(true);

    await set('#category-0', MENU[0].name);
    expect(dishOptions(0).map((o) => o.value)).toEqual(MENU[0].dishes);

    await set('#dish-0', MENU[0].dishes[0]);
    await set('#category-0', MENU[1].name);
    expect(dishOptions(0).map((o) => o.value)).toEqual(MENU[1].dishes);
    expect(page.querySelector<HTMLSelectElement>('#dish-0')!.value).toBe('');
  });

  it('adds and removes rows, and blocks picking the same dish twice', async () => {
    await set('#category-0', MENU[0].name);
    await set('#dish-0', MENU[0].dishes[0]);
    await click('#add-dish');
    await set('#category-1', MENU[0].name);
    expect(dishOptions(1)[0].disabled).toBe(true);
    expect(dishOptions(1)[1].disabled).toBe(false);

    await click('.remove');
    expect(page.querySelectorAll('.row').length).toBe(1);
    expect(dishOptions(0)[0].disabled).toBe(false);
  });

  it('shows errors instead of a summary when details are missing', async () => {
    await click('button[type=submit]');
    expect(page.querySelector('dl')).toBeNull();
    expect(page.querySelector('#name-error')?.textContent).toContain('Enter your name');
  });

  it('requires a dish once a category is chosen', async () => {
    await fillDetails();
    await set('#category-0', MENU[0].name);
    await click('button[type=submit]');
    expect(page.querySelector('dl')).toBeNull();
    expect(page.querySelector('#dish-error-0')?.textContent).toContain('Choose a dish');
  });

  it('summarises a valid request, says it was not sent, and keeps it for editing', async () => {
    await fillDetails();
    await set('#category-0', MENU[0].name);
    await set('#dish-0', MENU[0].dishes[0]);
    await click('#add-dish');
    await click('button[type=submit]');

    expect(page.querySelector('dl')?.textContent).toContain(MENU[0].dishes[0]);
    expect(page.querySelector('.notice')?.textContent).toContain('hasn’t reached us');

    await click('button');
    expect(page.querySelector<HTMLInputElement>('#name')!.value).toBe('Sam');
    expect(page.querySelector<HTMLSelectElement>('#dish-0')!.value).toBe(MENU[0].dishes[0]);
  });
});
