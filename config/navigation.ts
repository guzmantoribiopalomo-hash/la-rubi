export interface NavigationItem {
  label: string;
  href: string;
}

export const navigation: NavigationItem[] = [
  {
    label: "Inicio",
    href: "/",
  },
  {
    label: "Nuestra historia",
    href: "/nuestra-historia",
  },
  {
    label: "Productos",
    href: "/productos",
  },
  {
    label: "Nuestro local",
    href: "/nuestro-local",
  },
  {
    label: "Punto Rubí",
    href: "/punto-rubi",
  },
  {
    label: "Contacto",
    href: "/contacto",
  },
];

export const franchiseCTA: NavigationItem = {
  label: "Abre tu punto Rubí",
  href: "/abre-tu-punto-rubi",
};