import{n as e}from"./rolldown-runtime-DkW27tQK.js";var t,n,r,i;function a(){return(a=e((()=>{t={title:`Pages/Fiche Service`,decorators:[e=>`<div style="max-width: 1600px; margin: 0 auto;">${e()}</div>`],tags:[`autodocs`],parameters:{layout:`padded`,docs:{description:{component:'\nPrésentation type d\'une "Fiche Service" (service d\'insertion référencé, ex. Dora).\n\n### Règles d\'intégration\n- Le titre de la zone d\'actions rapides est un `<h2 class="visually-hidden">` pour conserver une hiérarchie de titres cohérente.\n- Chaque `.c-box` comporte un titre `<h2 class="h3">` (pas d\'onglets sur cette page, les box sont directement sous le `<h1>`).\n- Les données sont présentées avec `.list-data` (`<small>` libellé + `<strong>` valeur, complément en `.text-muted .fs-sm`).\n- Une description longue est tronquée avec deux zones `.collapse` (résumé / texte complet) pilotées par un même bouton "Lire la suite".\n- Le bouton "Appeler" ouvre une modale affichant le numéro avec un bouton de copie.\n'}}}},n=()=>`
<main class="s-main" role="main">
  <section class="s-title-02">
    <div class="s-title-02__container container">
      <div class="s-title-02__row row">
        <div class="s-title-02__col col-12">
          <div class="c-prevstep">
            <a href="#" class="btn btn-ico btn-link ps-0" aria-label="Retour à la page précédente">
              <i class="ri-arrow-drop-left-line ri-xl fw-medium" aria-hidden="true"></i>
              <span>Retour</span>
            </a>
          </div>
          <h1>
            Aide au financement de la mobilité
            <span class="badge badge-base rounded-pill text-bg-warning">
              <i class="ri-error-warning-line me-1" aria-hidden="true"></i>
              Mise à jour ancienne : 01/01/2026
            </span>
          </h1>
          <div class="c-box c-box--action">
            <h2 class="visually-hidden">Actions rapides</h2>
            <div class="form-row align-items-center gx-3">
              <div class="form-group col-12 col-lg-auto">
                <a class="btn btn-lg btn-white btn-block btn-ico justify-content-center" href="#">
                  <i class="ri-file-lock-line fw-medium" aria-hidden="true"></i>
                  <span>Orienter votre usager en ligne</span>
                </a>
              </div>
              <div class="form-group col-12 col-lg-auto">
                <button class="btn btn-lg btn-outline-white btn-block justify-content-center" type="button" data-bs-toggle="modal" data-bs-target="#service-contact-phone-modal">Appeler</button>
              </div>
              <div class="form-group col-12 col-lg-auto">
                <a class="btn btn-lg btn-outline-white btn-block justify-content-center" href="mailto:contact@example.com">Envoyer un email</a>
              </div>
              <div class="form-group col-12 col-lg d-lg-flex justify-content-lg-end">
                <div class="dropdown">
                  <button id="other_actions_orientation" class="btn btn-lg btn-link-white btn-block w-lg-auto pe-0" type="button" aria-haspopup="true" aria-expanded="false" aria-label="Plus d'actions" data-bs-toggle="dropdown">
                    <i class="ri-more-2-fill fw-medium" aria-hidden="true"></i>
                  </button>
                  <div class="dropdown-menu dropdown-menu-lg-end" aria-labelledby="other_actions_orientation">
                    <button class="btn btn-ico justify-content-start dropdown-item" type="button" data-it-clipboard-button="copy" data-it-copy-to-clipboard="https://example.com/insertion/services/exemple/" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-trigger="manual" data-bs-title="Copié !">
                      <i class="ri-file-copy-line fw-normal" aria-hidden="true"></i>
                      <span>Copier le lien de cette page</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="s-section">
    <div class="s-section__container container">
      <div class="s-section__row row">
        <div class="s-section__col col-12 col-lg-8 order-2 order-lg-1">
          <div class="c-box mb-3 mb-md-4">
            <h2 class="h3">Présentation du service</h2>
            <div class="collapse show has-no-transition" id="collapse-description-collapsed">
              <div class="mb-0">
                <p>CONDITIONS D’ÉLIGIBILITÉ</p>
                <p>Dispositif destiné aux personnes dont l'accès au crédit bancaire classique est rendu difficile par une situation économique ou sociale fragile. La structure propose un prêt pour fa…</p>
              </div>
              <button class="btn-link d-inline-block mt-2" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-description-collapsed, #collapse-description-expanded" aria-expanded="false" aria-controls="collapse-description-collapsed collapse-description-expanded">
                Lire la suite
              </button>
            </div>
            <div class="collapse has-no-transition" id="collapse-description-expanded">
              <div class="mb-0">
                <p>CONDITIONS D’ÉLIGIBILITÉ</p>
                <p>Dispositif destiné aux personnes dont l'accès au crédit bancaire classique est rendu difficile par une situation économique ou sociale fragile. La structure propose un prêt pour faciliter les déplacements dans le cadre d'un projet professionnel.</p>
                <p>DESCRIPTIF : Montant : jusqu’à 5 000 €</p>
                <p>Durée : jusqu’à 36 mois</p>
                <p>Garantie : une personne de votre entourage caution solidaire pour la moitié du montant emprunté ou dépôt de garantie pour 25 % de la somme empruntée</p>
                <p>Financement de tout type de besoin : l’achat, la réparation ou la location d’un véhicule, permis de conduire, formation professionnelle, etc.</p>
              </div>
            </div>
          </div>

          <div class="c-box mb-3 mb-md-4">
            <h2 class="h3">Type de service</h2>
            <p class="mt-n3 fs-sm text-warning">
              <i class="ri-time-line" aria-hidden="true"></i>
              Réponse au formulaire : entre 8 et 14 jours
            </p>
            <ul class="list-data">
              <li>
                <small>Thématiques et besoins associés</small>
                <ul>
                  <li>
                    <strong>Difficultés financières</strong>
                    <span class="d-block text-muted fs-sm fw-normal">Acquérir une autonomie budgétaire</span>
                  </li>
                  <li>
                    <strong>Mobilité</strong>
                    <span class="d-block text-muted fs-sm fw-normal">Accéder à un véhicule, Entretenir et réparer son véhicule, Financer ma mobilité, Préparer un permis</span>
                  </li>
                </ul>
              </li>
              <li>
                <small>Type de service</small>
                <strong>Aide financière</strong>
              </li>
              <li>
                <small>Service financé par</small>
                <strong>Conseil départemental, Région</strong>
              </li>
            </ul>
          </div>

          <div class="c-box mb-3 mb-md-4">
            <h2 class="h3">Éligibilité au service</h2>
            <ul class="list-data">
              <li>
                <small>Public concerné</small>
                <div>
                  <strong>Tous publics</strong>
                </div>
              </li>
              <hr class="my-4">
              <li>
                <small>Frais à charge</small>
                <div>
                  <strong>Gratuit</strong>
                  <span class="d-block text-muted fs-sm fw-normal">Le prêt comporte un taux d'intérêt fixe</span>
                </div>
              </li>
              <hr class="my-4">
              <li>
                <small>Service mobilisable par</small>
                <strong>Professionnels et usagers</strong>
              </li>
              <li>
                <small>Modes de mobilisation</small>
                <div>
                  <strong>Envoyer un courriel, Utiliser le lien de mobilisation</strong>
                  <span class="d-block text-muted fs-sm fw-normal">Téléphoner au 01 00 00 00 00</span>
                </div>
              </li>
              <hr class="my-4">
              <li>
                <small>Zones d'éligibilité</small>
                <strong>France entière</strong>
              </li>
            </ul>
          </div>

          <div class="c-box mb-3 mb-md-4">
            <h2 class="h3">Conditions d'accueil</h2>
            <ul class="list-data">
              <li>
                <small>Modes d'accueil</small>
                <div>
                  <strong>À distance, En présentiel</strong>
                </div>
              </li>
              <hr class="my-4">
              <li>
                <small>Lieu d'accueil</small>
                <address>1 rue de l'Exemple, 00000 Ville</address>
              </li>
            </ul>
          </div>
        </div>

        <div class="s-section__col col-12 col-lg-4 order-1 order-lg-2">
          <div class="c-box mb-3 mb-md-4">
            <h2 class="h3">Informations de la structure</h2>
            <p>Nom de la structure - Association d'aide à l'insertion</p>
            <a href="#" class="btn btn-secondary w-100">Voir la fiche structure</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>

<div class="modal fade" id="service-contact-phone-modal" tabindex="-1" aria-labelledby="service-contact-phone-modal-label" aria-modal="true" role="dialog">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title" id="service-contact-phone-modal-label">
          Contacter le service par téléphone au 01 00 00 00 00
          <button class="mx-sm-2" type="button" data-it-clipboard-button="copy" data-it-copy-to-clipboard="0100000000" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-trigger="manual" data-bs-container="body" data-bs-custom-class="modal-tooltip" data-bs-title="Copié !">
            <i class="ri-file-copy-line fw-normal" aria-hidden="true"></i>
            <span class="visually-hidden">Copier</span>
          </button>
        </h3>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline-primary" data-bs-dismiss="modal" type="button">Fermer</button>
      </div>
    </div>
  </div>
</div>
`,r={render:n,parameters:{controls:{disable:!0},docs:{controls:{disable:!0},description:{story:"Fiche service complète : en-tête avec actions rapides, contenu principal en plusieurs `.c-box` et sidebar structure."}}}},i=[`FicheService`],r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: renderFicheService,
  parameters: {
    controls: { disable: true },
    docs: {
      controls: { disable: true },
      description: {
        story: "Fiche service complète : en-tête avec actions rapides, contenu principal en plusieurs \`.c-box\` et sidebar structure.",
      },
    },
  },
}`,...r.parameters?.docs?.source}}}})))()}a();export{r as FicheService,i as __namedExportsOrder,t as default};