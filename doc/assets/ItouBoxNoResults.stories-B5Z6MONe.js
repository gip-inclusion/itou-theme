import{n as e}from"./rolldown-runtime-DkW27tQK.js";var t,n,r,i;function a(){return(a=e((()=>{t={title:`Components/Box No Results`,decorators:[e=>`<div style="max-width: 1000px; margin: 0 auto;">${e()}</div>`],tags:[`autodocs`],argTypes:{withDescription:{control:`boolean`,description:`Affiche le texte complémentaire (optionnel).`},withCta:{control:`boolean`,description:`Affiche le CTA (optionnel).`}},parameters:{layout:`padded`,docs:{description:{component:`
Box affichée lorsqu'une recherche ne renvoie aucun résultat. Le titre est obligatoire ; le texte complémentaire et le CTA sont optionnels et peuvent être affichés ou masqués avec les contrôles.

### Anatomie
1. **Conteneur** - box centrée dans la page
2. **Illustration** - image décorative qui accompagne le message
3. **Titre** - message principal obligatoire
4. **Texte complémentaire** (optionnel) - conseil ou précision pour la personne
5. **CTA** (optionnel) - lien vers une action utile, par exemple modifier la recherche

### Classes CSS
| Classe | Description |
|--------|-------------|
| \`.c-box\` | Conteneur visuel de la box |
| \`.d-flex.align-items-center.justify-content-center\` | Centre le contenu dans la box |
| \`.text-center\` | Centre le texte |
| \`.mw-md-66\` | Limite la largeur du contenu sur les écrans moyens et plus grands |
| \`.btn.btn-sm.btn-primary\` | Style du CTA |

### Accessibilité
- Le titre obligatoire doit décrire clairement l'absence de résultats.
- L'illustration étant décorative, son attribut \`alt\` reste vide.
- Le libellé du CTA doit décrire l'action proposée.
`}}}},n=({withDescription:e,withCta:t})=>`
<div class="c-box d-flex align-items-center justify-content-center">
  <div class="text-center text-balance mw-md-66">
    <img class="img-fluid" src="https://gip-inclusion.github.io/itou-theme/images/illustration-no-result.png" alt="" width="150" loading="lazy">
    <p class="my-2">
      <strong>Aucun résultat ne correspond à votre recherche</strong>
    </p>
    ${e?`<p><i>Essayez de modifier vos critères de recherche.</i></p>`:``}
    ${t?`<a class="btn btn-sm btn-primary" href="">Modifier ma recherche</a>`:``}
  </div>
</div>
`,r={render:n,args:{withDescription:!0,withCta:!0}},i=[`NoResults`],r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render,
  args: {
    withDescription: true,
    withCta: true,
  },
}`,...r.parameters?.docs?.source}}}})))()}a();export{r as NoResults,i as __namedExportsOrder,t as default};