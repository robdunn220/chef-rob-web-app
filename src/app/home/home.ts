import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GALLERY, HERO_IMAGE, SERVICES, SITE } from '../content/site';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly site = SITE;
  protected readonly services = SERVICES;
  protected readonly hero = HERO_IMAGE;
  protected readonly gallery = GALLERY;
  protected readonly phoneHref = 'tel:' + SITE.phone.replace(/[^\d+]/g, '');
}
