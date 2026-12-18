export default {
  title: "Components/Box No Results",
  decorators: [(Story) => `<div style="max-width: 1000px; margin: 0 auto;">${Story()}</div>`],
  tags: ["autodocs"],
  argTypes: {
    withDescription: {
      control: "boolean",
      description: "Affiche le texte complémentaire (optionnel).",
    },
    withCta: {
      control: "boolean",
      description: "Affiche le CTA (optionnel).",
    },
    withCtaIcon: {
      control: "boolean",
      description: "Affiche une icône avant le libellé du CTA (optionnel).",
      if: { arg: "withCta" },
    },
    ctaClass: {
      control: "select",
      options: ["btn-outline-primary", "btn-primary"],
      description: "Classes du bouton, en complément de `.btn`.",
      if: { arg: "withCta" },
    },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Box affichée lorsqu'une recherche ne renvoie aucun résultat. Le titre est obligatoire ; le texte complémentaire et le CTA sont optionnels et peuvent être affichés ou masqués avec les contrôles.

### Anatomie
1. **Conteneur** - box centrée dans la page
2. **Illustration** - image décorative qui accompagne le message
3. **Titre** - message principal obligatoire
4. **Texte complémentaire** (optionnel) - conseil ou précision pour la personne
5. **CTA** (optionnel) - lien vers une action utile, par exemple modifier la recherche. Il peut être précédé d'une icône (\`.btn-ico\`).

### Classes CSS
| Classe | Description |
|--------|-------------|
| \`.c-box\` | Conteneur visuel de la box |
| \`.d-flex.align-items-center.justify-content-center\` | Centre le contenu dans la box |
| \`.text-center\` | Centre le texte |
| \`.mw-md-66\` | Limite la largeur du contenu sur les écrans moyens et plus grands |
| \`.text-balance\` | Équilibre les retours à la ligne du texte |
| \`.btn.btn-outline-primary\` | Style par défaut du CTA (modifiable, ex. \`.btn-primary\`, \`.btn-sm\`) |
| \`.btn-ico\` | Aligne l'icône et le libellé du CTA (si une icône est présente) |

### Accessibilité
- Le titre obligatoire doit décrire clairement l'absence de résultats.
- L'illustration étant décorative, son attribut \`alt\` reste vide.
- Le libellé du CTA doit décrire l'action proposée.
- L'icône du CTA est décorative et doit posséder \`aria-hidden="true"\`.
`,
      },
    },
  },
};

const render = ({ withDescription, withCta, withCtaIcon, ctaClass }) => {
  const ctaContent = withCtaIcon
    ? `<i class="ri-search-line ri-lg" aria-hidden="true"></i>
      <span>Modifier ma recherche</span>`
    : "Modifier ma recherche";
  const descriptionHtml = withDescription ? `<p><i>Essayez de modifier vos critères de recherche.</i></p>` : "";
  const ctaHtml = withCta
    ? `<a class="btn ${ctaClass}${withCtaIcon ? " btn-ico" : ""}" href="">
      ${ctaContent}
    </a>`
    : "";
  return `
<div class="c-box d-flex align-items-center justify-content-center">
  <div class="text-center text-balance mw-md-66">
    <img src="https://gip-inclusion.github.io/itou-theme/images/illustration-no-result.png" alt="" width="150" loading="lazy">
    <p class="my-2">
      <strong>Aucun résultat ne correspond à votre recherche</strong>
    </p>
    ${descriptionHtml}
    ${ctaHtml}
  </div>
</div>
`;
};

export const NoResults = {
  render,
  args: {
    withDescription: true,
    withCta: true,
    withCtaIcon: false,
    ctaClass: "btn-outline-primary",
  },
};
