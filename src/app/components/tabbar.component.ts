import { Component, Input, OnInit } from "@angular/core";
import { NgFor } from "@angular/common";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { IonFooter, IonIcon } from "@ionic/angular/standalone";
import { addIcons } from "ionicons";
import {
  homeOutline,
  home,
  briefcaseOutline,
  briefcase,
  peopleOutline,
  people,
  walletOutline,
  wallet,
  timeOutline,
  time,
  cashOutline,
  cash,
} from "ionicons/icons";

export interface TabItem {
  label: string;
  route: string;
  icon: string;
}

// Pestañas de cada zona. La barra elige la lista según la URL
// (/admin, /secretaria o /employee), así hay un solo componente.
export const TABS: Record<"admin" | "secretaria" | "employee", TabItem[]> = {
  admin: [
    { label: "Inicio", route: "/admin/inicio", icon: "home" },
    { label: "Trabajos", route: "/admin/trabajos", icon: "briefcase" },
    { label: "Equipo", route: "/admin/colaboradores", icon: "people" },
    { label: "Finanzas", route: "/admin/finanzas", icon: "wallet" },
    { label: "Historial", route: "/admin/historial", icon: "time" },
  ],
  secretaria: [
    { label: "Inicio", route: "/secretaria/inicio", icon: "home" },
    { label: "Trabajos", route: "/secretaria/trabajos", icon: "briefcase" },
    { label: "Equipo", route: "/secretaria/equipo", icon: "people" },
    { label: "Finanzas", route: "/secretaria/finanzas", icon: "wallet" },
    { label: "Mi dinero", route: "/secretaria/mi-dinero", icon: "cash" },
  ],
  employee: [
    { label: "Inicio", route: "/employee/inicio", icon: "home" },
    { label: "Trabajos", route: "/employee/trabajos", icon: "briefcase" },
    { label: "Mi dinero", route: "/employee/finanzas", icon: "wallet" },
  ],
};

export function tabsForUrl(url: string): TabItem[] {
  if (url.startsWith("/secretaria")) return TABS.secretaria;
  if (url.startsWith("/employee")) return TABS.employee;
  return TABS.admin;
}

// =====================================================
// BARRA INFERIOR ÚNICA (todos los roles)
// =====================================================
// Sin [items], usa las pestañas de la zona de la URL actual.
@Component({
  selector: "app-tabbar",
  standalone: true,
  imports: [NgFor, RouterLink, RouterLinkActive, IonFooter, IonIcon],
  template: `
    <ion-footer class="tb-footer ion-no-border">
      <nav class="tb-bar">
        <a
          *ngFor="let t of items"
          class="tb-item"
          [routerLink]="t.route"
          routerLinkActive="tb-active"
          #rla="routerLinkActive"
        >
          <span class="tb-pill">
            <ion-icon [name]="rla.isActive ? t.icon : t.icon + '-outline'"></ion-icon>
          </span>
          <span class="tb-label">{{ t.label }}</span>
        </a>
      </nav>
    </ion-footer>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .tb-footer {
        background: color-mix(in srgb, var(--t-surface) 86%, transparent);
        -webkit-backdrop-filter: saturate(180%) blur(18px);
        backdrop-filter: saturate(180%) blur(18px);
        border-top: 1px solid var(--t-border);
        padding-bottom: var(--t-safe-bottom);
        padding-left: var(--t-safe-left);
        padding-right: var(--t-safe-right);
      }
      .tb-bar {
        display: flex;
        justify-content: space-around;
        align-items: stretch;
        max-width: 640px;
        margin: 0 auto;
        padding: 6px 6px 6px;
      }
      .tb-item {
        flex: 1;
        min-height: 52px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        padding: 2px 0;
        text-decoration: none;
        color: var(--t-muted);
        -webkit-tap-highlight-color: transparent;
      }
      .tb-item:active .tb-pill {
        transform: scale(0.92);
      }
      .tb-pill {
        width: 60px;
        height: 32px;
        border-radius: 999px;
        display: grid;
        place-items: center;
        transition: background 0.2s ease, transform 0.12s ease;
      }
      .tb-pill ion-icon {
        font-size: 23px;
      }
      .tb-label {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.1px;
      }
      .tb-active {
        color: var(--t-primary);
      }
      .tb-active .tb-pill {
        background: var(--t-primary-soft);
      }
      .tb-active .tb-label {
        font-weight: 800;
      }
    `,
  ],
})
export class TabbarComponent implements OnInit {
  @Input() items: TabItem[] = [];

  constructor(private readonly router: Router) {
    addIcons({
      "home-outline": homeOutline,
      home,
      "briefcase-outline": briefcaseOutline,
      briefcase,
      "people-outline": peopleOutline,
      people,
      "wallet-outline": walletOutline,
      wallet,
      "time-outline": timeOutline,
      time,
      "cash-outline": cashOutline,
      cash,
    });
  }

  ngOnInit() {
    if (!this.items.length) {
      this.items = tabsForUrl(this.router.url);
    }
  }
}
