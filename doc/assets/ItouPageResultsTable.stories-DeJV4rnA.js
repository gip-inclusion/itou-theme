import{n as e}from"./rolldown-runtime-DkW27tQK.js";var t,n,r,i,a,o;function s(){return(s=e((()=>{t={title:`Pages/Liste de résultats`,decorators:[e=>`<div style="max-width: 1600px; margin: 0 auto;">${e()}</div>`],tags:[`autodocs`],parameters:{layout:`padded`,docs:{description:{component:'\nPrésentation type d\'une **liste de résultats en tableau** (ex. demandes envoyées par un prescripteur).\n\n### Règles d\'intégration\n- Le tableau est précédé d\'un `<caption class="visually-hidden">` décrivant son contenu et la possibilité de tri.\n- Les colonnes triables ont un `<button>` dans leur `<th>` et un attribut `aria-sort` (`none`, `ascending`, `descending`).\n- La section de résultats est liée au compteur via `aria-labelledby`.\n- La première colonne contient un lien `.btn-link` vers le détail ; la dernière colonne (`.text-end.w-50px`) un bouton icône `.btn-ico-only` avec infobulle et libellé accessible.\n- Les statuts sont affichés en `.badge.rounded-pill.badge-sm`.\n- Une valeur absente est affichée en `<i class="text-disabled">`.\n\nLes deux onglets correspondent à deux pages distinctes côté application : une story par onglet.\n'}}}},n=()=>`
<main class="s-main" role="main">
  <div class="toast-container" aria-live="polite" aria-atomic="true"></div>

  <section class="s-title-02">
    <div class="s-title-02__container container">
      <div class="s-title-02__row row">
        <div class="s-title-02__col col-12">
          <div class="c-title">
            <div class="c-title__main">
              <h1>Demandes envoyées</h1>
            </div>

            <div class="c-title__cta" role="group" aria-label="Actions sur les candidatures">
              <div id="job-applications-export-link">
                <a href="#" class="btn btn-lg btn-ico btn-secondary w-100" aria-label="Exporter la liste de candidatures">
                  <i class="ri-download-line fw-medium" aria-hidden="true"></i>
                  <span>Exporter</span>
                </a>
              </div>

              <a href="#" class="btn btn-lg btn-primary btn-ico">
                <i class="ri-draft-line fw-medium" aria-hidden="true"></i>
                <span>Postuler pour un usager</span>
              </a>
            </div>
          </div>

          <div>
            <div class="alert alert-important alert-dismissible-once mb-4" role="status" id="mon-recap-banner-2025-07">
              <button type="button" class="btn-close" aria-label="Fermer"></button>

              <div class="row">
                <div class="col-auto pe-0">
                  <i class="ri-alert-line ri-xl text-important" aria-hidden="true"></i>
                </div>

                <div class="col">
                  <p class="mb-2">
                    <strong>Facilitez vos accompagnements avec Mon Récap</strong>
                  </p>

                  <p class="mb-0">
                    Offrez aux personnes que vous accompagnez un carnet pour les aider dans leurs démarches et gagner en autonomie. Testez gratuitement l’outil
                    avec 15 carnets, puis adoptez Mon Récap en choisissant l’une de nos offres.
                  </p>
                </div>

                <div class="col-12 col-md-auto mt-3 mt-md-0 d-flex align-items-center justify-content-center">
                  <a class="btn btn-sm btn-primary has-external-link" target="_blank" rel="noopener" href="https://mon-recap.inclusion.beta.gouv.fr/">
                    Je commande
                  </a>
                </div>
              </div>
            </div>
          </div>

          <ul class="s-tabs-01__nav nav nav-tabs mb-0" data-it-sliding-tabs="true">
            <li class="nav-item">
              <a class="nav-link active" href="#">Candidatures vers des emplois</a>
            </li>
            <li class="nav-item">
              <a class="nav-link">Orientations vers des services</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>


  <section class="s-section">
    <div class="s-section__container container">
      <div class="s-section__row row">
        <div class="col-12">
          <h2 class="mb-3 mb-md-4"><span id="list-job-applications-title">Candidatures vers des emplois (actives)</span></h2>
        </div>
      </div>

      <div class="s-section__row row selection-indicator">
        <div class="col-12">
          <div></div>
          <div class="btn-dropdown-filter-group mb-3 mb-md-4">
            <div class="dropdown">
              <button
                type="button"
                class="btn btn-dropdown-filter dropdown-toggle"
                data-bs-toggle="dropdown"
                data-bs-display="static"
                data-bs-auto-close="outside"
                aria-expanded="false"
              >
                Statut
              </button>
              <ul class="dropdown-menu">
                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_states_0-top" class="form-check-input" name="states" type="checkbox" value="new" />
                    <label for="id_states_0-top" class="form-check-label">Nouvelle candidature</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_states_1-top" class="form-check-input" name="states" type="checkbox" value="processing" />
                    <label for="id_states_1-top" class="form-check-label">Candidature à l&#x27;étude</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_states_2-top" class="form-check-input" name="states" type="checkbox" value="postponed" />
                    <label for="id_states_2-top" class="form-check-label">Candidature en attente</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_states_3-top" class="form-check-input" name="states" type="checkbox" value="prior_to_hire" />
                    <label for="id_states_3-top" class="form-check-label">Action préalable à l’embauche</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_states_4-top" class="form-check-input" name="states" type="checkbox" value="accepted" />
                    <label for="id_states_4-top" class="form-check-label">Candidature acceptée</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_states_5-top" class="form-check-input" name="states" type="checkbox" value="refused" />
                    <label for="id_states_5-top" class="form-check-label">Candidature déclinée</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_states_6-top" class="form-check-input" name="states" type="checkbox" value="cancelled" />
                    <label for="id_states_6-top" class="form-check-label">Embauche annulée</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_states_7-top" class="form-check-input" name="states" type="checkbox" value="obsolete" />
                    <label for="id_states_7-top" class="form-check-label">Embauché ailleurs</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_states_8-top" class="form-check-input" name="states" type="checkbox" value="pool" />
                    <label for="id_states_8-top" class="form-check-label">Vivier de candidatures</label>
                  </div>
                </li>
              </ul>
            </div>

            <div class="dropdown">
              <button
                type="button"
                class="btn btn-dropdown-filter dropdown-toggle"
                data-bs-toggle="dropdown"
                data-bs-display="static"
                data-bs-auto-close="outside"
                aria-expanded="false"
              >
                Fiches de poste
              </button>
              <ul class="dropdown-menu">
                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_selected_jobs_0-top" class="form-check-input" name="selected_jobs" type="checkbox" value="10349" />
                    <label for="id_selected_jobs_0-top" class="form-check-label">Agent administratif / Agente administrative</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_selected_jobs_1-top" class="form-check-input" name="selected_jobs" type="checkbox" value="10372" />
                    <label for="id_selected_jobs_1-top" class="form-check-label">Agent / Agente d&#x27;accueil</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_selected_jobs_2-top" class="form-check-input" name="selected_jobs" type="checkbox" value="10666" />
                    <label for="id_selected_jobs_2-top" class="form-check-label">Agent / Agente d&#x27;entretien de la voirie</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_selected_jobs_3-top" class="form-check-input" name="selected_jobs" type="checkbox" value="10571" />
                    <label for="id_selected_jobs_3-top" class="form-check-label">Agent / Agente de propreté de locaux</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_selected_jobs_4-top" class="form-check-input" name="selected_jobs" type="checkbox" value="16235" />
                    <label for="id_selected_jobs_4-top" class="form-check-label">Machiniste cinéma</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_selected_jobs_5-top" class="form-check-input" name="selected_jobs" type="checkbox" value="16464" />
                    <label for="id_selected_jobs_5-top" class="form-check-label">Mécanicien / Mécanicienne de garage automobile</label>
                  </div>
                </li>
              </ul>
            </div>

            <div class="dropdown">
              <button
                type="button"
                class="btn btn-dropdown-filter dropdown-toggle"
                data-bs-toggle="dropdown"
                data-bs-display="static"
                data-bs-auto-close="outside"
                aria-expanded="false"
              >
                Départements
              </button>
              <ul class="dropdown-menu">
                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_departments_0-top" class="form-check-input" name="departments" type="checkbox" value="13" />
                    <label for="id_departments_0-top" class="form-check-label">13 - Bouches-du-Rhône</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_departments_1-top" class="form-check-input" name="departments" type="checkbox" value="22" />
                    <label for="id_departments_1-top" class="form-check-label">22 - Côtes-d&#x27;Armor</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_departments_2-top" class="form-check-input" name="departments" type="checkbox" value="29" />
                    <label for="id_departments_2-top" class="form-check-label">29 - Finistère</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_departments_3-top" class="form-check-input" name="departments" type="checkbox" value="33" />
                    <label for="id_departments_3-top" class="form-check-label">33 - Gironde</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_departments_4-top" class="form-check-input" name="departments" type="checkbox" value="34" />
                    <label for="id_departments_4-top" class="form-check-label">34 - Hérault</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_departments_5-top" class="form-check-input" name="departments" type="checkbox" value="57" />
                    <label for="id_departments_5-top" class="form-check-label">57 - Moselle</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_departments_6-top" class="form-check-input" name="departments" type="checkbox" value="64" />
                    <label for="id_departments_6-top" class="form-check-label">64 - Pyrénées-Atlantiques</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_departments_7-top" class="form-check-input" name="departments" type="checkbox" value="80" />
                    <label for="id_departments_7-top" class="form-check-label">80 - Somme</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_departments_8-top" class="form-check-input" name="departments" type="checkbox" value="90" />
                    <label for="id_departments_8-top" class="form-check-label">90 - Territoire de Belfort</label>
                  </div>
                </li>
              </ul>
            </div>

            <button type="button" class="btn btn-ico btn-dropdown-filter">
              <i class="ri-sound-module-fill fw-medium" aria-hidden="true"></i>
              <span>
                Tous les filtres
                <span id="all-filters-btn"></span>
              </span>
            </button>

            <div class="ms-md-auto" id="apply-list-filter-counter"></div>
          </div>
        </div>
      </div>

      <div class="s-section__row row">
        <div class="col-12">
          <div class="d-flex flex-column flex-md-row align-items-md-center mb-3 mb-md-4">
            <div class="flex-md-grow-1">
              <p class="mb-0" id="apply-list-count">25 résultats</p>
            </div>
            <div class="flex-column flex-md-row mt-3 mt-md-0">
              <div class="w-lg-400px">
                <label class="visually-hidden" for="id_job_seeker">Nom de l’usager</label>
                <select name="job_seeker" data-placeholder="Nom de l’usager" class="form-select" id="id_job_seeker">
                  <option value=""></option>
                </select>
              </div>
            </div>
          </div>

          <section aria-labelledby="apply-list-count" id="job-applications-section">
            <div class="table-responsive mt-3 mt-md-4">
              <table class="table table-hover table-sortable">
                <caption class="visually-hidden">
                  Liste des candidatures (les colonnes disposant d’un bouton dans leur entête peuvent être triées en cliquant sur le bouton)
                </caption>
                <thead>
                  <tr>
                    <th scope="col" aria-sort="none">
                      <button type="button">Candidature de</button>
                    </th>

                    <th scope="col" aria-sort="descending">
                      <button type="button">Émise le</button>
                    </th>

                    <th scope="col">Employeur</th>

                    <th scope="col">Poste</th>
                    <th scope="col">Émetteur</th>

                    <th scope="col" class="text-nowrap">Critères administratifs</th>
                    <th scope="col">Statut éligibilité</th>

                    <th scope="col" class="text-end w-50px">
                      <span class="visually-hidden">Actions possibles sur les candidatures</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">GARCIA Manon</a>
                      <span class="d-block">33 - Bordeaux</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-info">Nouvelle candidature</span>
                    </td>

                    <td>07/12/2026</td>

                    <td>CCAS de Ville-Exemple</td>

                    <td>Candidature spontanée</td>
                    <td>Vous</td>

                    <td>
                      <ul class="mb-0">
                        <li>Bénéficiaire du RSA</li>
                      </ul>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-success-lighter text-success">
                          <i class="ri-pass-valid-line" aria-hidden="true"></i>
                          PASS&nbsp;IAE valide
                        </span>
                      </div>

                      <span class="d-block">Éligibilité validée par un prescripteur habilité</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de GARCIA Manon"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">GARCIA Manon</a>
                      <span class="d-block">33 - Bordeaux</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-success">Candidature acceptée</span>
                    </td>

                    <td>07/12/2026</td>

                    <td>ETTI Exemple</td>

                    <td>
                      <ul class="list-unstyled">
                        <li>Agent administratif / Agente administrative</li>
                      </ul>
                    </td>
                    <td>Vous</td>

                    <td>
                      <ul class="mb-0">
                        <li>Bénéficiaire du RSA</li>
                      </ul>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-success-lighter text-success">
                          <i class="ri-pass-valid-line" aria-hidden="true"></i>
                          PASS&nbsp;IAE valide
                        </span>
                      </div>

                      <span class="d-block">Éligibilité validée par un prescripteur habilité</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de GARCIA Manon"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">MARTIN Léa</a>
                      <span class="d-block">90 - Belfort</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-accent-03 text-primary">Candidature à l'étude</span>
                    </td>

                    <td>12/07/2026</td>

                    <td>CCAS de Ville-Exemple</td>

                    <td>Candidature spontanée</td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-success-lighter text-success">
                          <i class="ri-pass-valid-line" aria-hidden="true"></i>
                          PASS&nbsp;IAE valide
                        </span>
                      </div>

                      <span class="d-block">Éligibilité validée par un prescripteur habilité</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de MARTIN Léa"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">MARTIN Léa</a>
                      <span class="d-block">90 - Belfort</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-danger">Candidature déclinée</span>
                    </td>

                    <td>04/07/2026</td>

                    <td>ETTI Exemple</td>

                    <td>
                      <ul class="list-unstyled">
                        <li>Agent d&#x27;entretien balayage voirie H/F</li>

                        <li>Agent de propreté des locaux H/F</li>
                      </ul>
                    </td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-success-lighter text-success">
                          <i class="ri-pass-valid-line" aria-hidden="true"></i>
                          PASS&nbsp;IAE valide
                        </span>
                      </div>

                      <span class="d-block">Éligibilité validée par un prescripteur habilité</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de MARTIN Léa"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">DURAND Paul</a>
                      <span class="d-block">64 - Saint-Jean-De-Luz</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-info">Nouvelle candidature</span>
                    </td>

                    <td>27/08/2025</td>

                    <td>EI Garage Exemple Siège</td>

                    <td>Candidature spontanée</td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-success-lighter text-success">
                          <i class="ri-pass-valid-line" aria-hidden="true"></i>
                          PASS&nbsp;IAE valide
                        </span>
                      </div>

                      <span class="d-block">Éligibilité validée par un prescripteur habilité</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de DURAND Paul"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">MICHEL Yanis</a>
                      <span class="d-block">13 - Saint-Étienne-Du-Grès</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-info">Nouvelle candidature</span>
                    </td>

                    <td>31/07/2025</td>

                    <td>ETTI Exemple</td>

                    <td>Candidature spontanée</td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                          <i class="ri-error-warning-line" aria-hidden="true"></i>
                          Éligibilité IAE à valider
                        </span>
                      </div>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de MICHEL Yanis"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">MOREAU Alice</a>
                      <span class="d-block">29 - Morlaix</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-info">Nouvelle candidature</span>
                    </td>

                    <td>31/07/2025</td>

                    <td>EI Garage Exemple Siège</td>

                    <td>
                      <ul class="list-unstyled">
                        <li>Agent d&#x27;accueil</li>
                      </ul>
                    </td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                          <i class="ri-error-warning-line" aria-hidden="true"></i>
                          Éligibilité IAE à valider
                        </span>
                      </div>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de MOREAU Alice"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">PETIT Lucas</a>
                      <span class="d-block">13 - Saint-Étienne-Du-Grès</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-accent-03 text-primary">Candidature à l'étude</span>
                    </td>

                    <td>31/07/2025</td>

                    <td>EI Garage Exemple Siège</td>

                    <td>
                      <ul class="list-unstyled">
                        <li>Mécanicien / Mécanicienne de garage automobile</li>
                      </ul>
                    </td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                          <i class="ri-error-warning-line" aria-hidden="true"></i>
                          Éligibilité IAE à valider
                        </span>
                      </div>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de PETIT Lucas"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">SIMON Louis</a>
                      <span class="d-block">13 - Saint-Étienne-Du-Grès</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-accent-03 text-primary">Candidature en attente</span>
                    </td>

                    <td>31/07/2025</td>

                    <td>EI Garage Exemple Siège</td>

                    <td>Candidature spontanée</td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                          <i class="ri-error-warning-line" aria-hidden="true"></i>
                          Éligibilité IAE à valider
                        </span>
                      </div>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de SIMON Louis"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">ROBERT Chloé</a>
                      <span class="d-block">57 - Metz</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-info">Nouvelle candidature</span>
                    </td>

                    <td>31/07/2025</td>

                    <td>EI Garage Exemple Siège</td>

                    <td>
                      <ul class="list-unstyled">
                        <li>Agent d&#x27;accueil</li>
                      </ul>
                    </td>
                    <td>Vous</td>

                    <td>
                      <ul class="mb-0">
                        <li>Bénéficiaire du RSA</li>
                      </ul>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-success-lighter text-success">
                          <i class="ri-check-line" aria-hidden="true"></i>
                          Éligible à l’IAE
                        </span>
                      </div>

                      <span class="d-block">Éligibilité validée par un prescripteur habilité</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de ROBERT Chloé"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">LEFEBVRE Inès</a>
                      <span class="d-block">13 - Saint-Étienne-Du-Grès</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-info">Nouvelle candidature</span>
                    </td>

                    <td>31/07/2025</td>

                    <td>EI Garage Exemple Siège</td>

                    <td>
                      <ul class="list-unstyled">
                        <li>Agent d&#x27;accueil</li>
                      </ul>
                    </td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                          <i class="ri-error-warning-line" aria-hidden="true"></i>
                          Éligibilité IAE à valider
                        </span>
                      </div>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de LEFEBVRE Inès"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">BERNARD Hugo</a>
                      <span class="d-block">13 - Saint-Étienne-Du-Grès</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-info">Nouvelle candidature</span>
                    </td>

                    <td>31/07/2025</td>

                    <td>EI Garage Exemple Siège</td>

                    <td>
                      <ul class="list-unstyled">
                        <li>Agent d&#x27;accueil</li>
                      </ul>
                    </td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                          <i class="ri-error-warning-line" aria-hidden="true"></i>
                          Éligibilité IAE à valider
                        </span>
                      </div>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de BERNARD Hugo"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">RICHARD Noah</a>
                      <span class="d-block">90 - Belfort</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-danger">Candidature déclinée</span>
                    </td>

                    <td>28/07/2025</td>

                    <td>ETTI Exemple</td>

                    <td>Candidature spontanée</td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                          <i class="ri-error-warning-line" aria-hidden="true"></i>
                          Éligibilité IAE à valider
                        </span>
                      </div>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de RICHARD Noah"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">LAURENT Malik</a>
                      <span class="d-block">90 - Belfort</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-primary">Embauche annulée</span>
                    </td>

                    <td>24/07/2025</td>

                    <td>EI Garage Exemple Siège</td>

                    <td>Candidature spontanée</td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                          <i class="ri-error-warning-line" aria-hidden="true"></i>
                          Éligibilité IAE à valider
                        </span>
                      </div>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de LAURENT Malik"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">LAURENT Malik</a>
                      <span class="d-block">90 - Belfort</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-primary">Embauché ailleurs</span>
                    </td>

                    <td>24/07/2025</td>

                    <td>ETTI Exemple</td>

                    <td>Candidature spontanée</td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                          <i class="ri-error-warning-line" aria-hidden="true"></i>
                          Éligibilité IAE à valider
                        </span>
                      </div>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de LAURENT Malik"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">GARCIA Manon</a>
                      <span class="d-block">33 - Bordeaux</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-primary">Embauché ailleurs</span>
                    </td>

                    <td>24/07/2025</td>

                    <td>GEIQ Exemple</td>

                    <td>
                      <ul class="list-unstyled">
                        <li>Machiniste cinéma</li>
                      </ul>
                    </td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                        <i class="ri-error-warning-line" aria-hidden="true"></i>
                        Éligibilité GEIQ non confirmée
                      </span>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de GARCIA Manon"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">MARTIN Léa</a>
                      <span class="d-block">90 - Belfort</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-success">Candidature acceptée</span>
                    </td>

                    <td>24/07/2025</td>

                    <td>ETTI Exemple</td>

                    <td>
                      <ul class="list-unstyled">
                        <li>Agent de propreté des locaux H/F</li>
                      </ul>
                    </td>
                    <td>Vous</td>

                    <td>Le prescripteur habilité n'a pas renseigné de critères.</td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-success-lighter text-success">
                          <i class="ri-pass-valid-line" aria-hidden="true"></i>
                          PASS&nbsp;IAE valide
                        </span>
                      </div>

                      <span class="d-block">Éligibilité validée par un prescripteur habilité</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de MARTIN Léa"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">LEROY Adam</a>
                      <span class="d-block">13 - Saint-Étienne-Du-Grès</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-info">Nouvelle candidature</span>
                    </td>

                    <td>24/07/2025</td>

                    <td>EI Garage Exemple Nord</td>

                    <td>
                      <ul class="list-unstyled">
                        <li>Mécanicien / Mécanicienne de garage automobile</li>
                      </ul>
                    </td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                          <i class="ri-error-warning-line" aria-hidden="true"></i>
                          Éligibilité IAE à valider
                        </span>
                      </div>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de LEROY Adam"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">MICHEL Yanis</a>
                      <span class="d-block">13 - Saint-Étienne-Du-Grès</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-info">Nouvelle candidature</span>
                    </td>

                    <td>24/07/2025</td>

                    <td>EI Garage Exemple Siège</td>

                    <td>
                      <ul class="list-unstyled">
                        <li>Mécanicien / Mécanicienne de garage automobile</li>
                      </ul>
                    </td>
                    <td>Vous</td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <div class="d-flex align-items-center">
                        <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                          <i class="ri-error-warning-line" aria-hidden="true"></i>
                          Éligibilité IAE à valider
                        </span>
                      </div>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de MICHEL Yanis"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">MOREAU Alice</a>
                      <span class="d-block">29 - Morlaix</span>
                      <span class="badge rounded-pill text-nowrap badge-sm bg-info">Nouvelle candidature</span>
                    </td>

                    <td>20/02/2025</td>

                    <td>GEIQ Exemple</td>

                    <td>Candidature spontanée</td>
                    <td>
                      <i class="ri-home-smile-line" aria-hidden="true"></i>
                      France Travail - ARLES
                    </td>

                    <td>
                      <i class="text-disabled">Aucun critère sélectionné</i>
                    </td>
                    <td>
                      <span class="badge badge-sm rounded-pill bg-warning-lighter text-warning">
                        <i class="ri-error-warning-line" aria-hidden="true"></i>
                        Éligibilité GEIQ non confirmée
                      </span>

                      <span class="d-block">Un diagnostic doit être réalisé</span>
                    </td>

                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir sa candidature">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Gérer la candidature de MOREAU Alice"></i>
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <nav role="navigation" aria-label="Pagination">
              <ul class="pagination flex-wrap justify-content-center">
                <li class="page-item disabled">
                  <a class="page-link" aria-disabled="true" tabindex="-1" href="#">Premier</a>
                </li>

                <li class="page-item active">
                  <a class="page-link" aria-label="Page 1" aria-current="page" href="#">1</a>
                </li>

                <li class="page-item">
                  <a class="page-link" aria-label="Page 2" href="#">2</a>
                </li>

                <li class="page-item">
                  <a class="page-link" href="#">Dernier</a>
                </li>
              </ul>
            </nav>
          </section>
        </div>
      </div>
    </div>
  </section>
</main>
`,r=()=>`
<main class="s-main" role="main">
  <div class="toast-container" aria-live="polite" aria-atomic="true"></div>

  <section class="s-title-02">
    <div class="s-title-02__container container">
      <div class="s-title-02__row row">
        <div class="s-title-02__col col-12">
          <div class="c-title">
            <div class="c-title__main">
              <h1>Demandes envoyées</h1>
            </div>

            <div class="c-title__cta">
              <a href="#" class="btn btn-lg btn-ico btn-primary">
                <i aria-hidden="true" class="ri-add-line ri-lg"></i>
                <span>Orienter un usager</span>
              </a>
            </div>
          </div>

          <div class="alert alert-info" role="status">
            <div class="row">
              <div class="col-auto pe-0">
                <i class="ri-information-line ri-xl text-info" aria-hidden="true"></i>
              </div>

              <div class="col">
                <p class="mb-0">
                  Retrouvez ici toutes les demandes d’orientation envoyées vers des services d’insertion pour les personnes accompagnées par votre structure
                  (ex&nbsp;: service de levée des freins en français, mobilité, logement…).
                </p>
              </div>
            </div>
          </div>

          <ul class="s-tabs-01__nav nav nav-tabs mb-0" data-it-sliding-tabs="true">
            <li class="nav-item">
              <a class="nav-link">Candidatures vers des emplois</a>
            </li>
            <li class="nav-item">
              <a class="nav-link active" href="#">Orientations vers des services</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>


  <section class="s-section">
    <div class="s-section__container container">
      <div class="s-section__row row">
        <div class="col-12">
          <h2 class="mb-3 mb-md-4">Orientations vers des services</h2>
        </div>
      </div>

      <div class="s-section__row row selection-indicator">
        <div class="col-12">
          <div></div>
          <div class="btn-dropdown-filter-group mb-3 mb-md-4">
            <div class="dropdown">
              <button
                type="button"
                class="btn btn-dropdown-filter dropdown-toggle"
                data-bs-toggle="dropdown"
                data-bs-display="static"
                data-bs-auto-close="outside"
                aria-expanded="false"
              >
                Statut
              </button>
              <ul class="dropdown-menu">
                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_statuses_0-top" class="form-check-input" name="statuses" type="checkbox" value="OUVERTE" />
                    <label for="id_statuses_0-top" class="form-check-label">En cours de traitement</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_statuses_1-top" class="form-check-input" name="statuses" type="checkbox" value="VALIDÉE" />
                    <label for="id_statuses_1-top" class="form-check-label">Validée</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_statuses_2-top" class="form-check-input" name="statuses" type="checkbox" value="EXPIRÉE" />
                    <label for="id_statuses_2-top" class="form-check-label">Expirée</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_statuses_3-top" class="form-check-input" name="statuses" type="checkbox" value="REFUSÉE" />
                    <label for="id_statuses_3-top" class="form-check-label">Déclinée</label>
                  </div>
                </li>
              </ul>
            </div>

            <div class="dropdown">
              <button
                type="button"
                class="btn btn-dropdown-filter dropdown-toggle"
                data-bs-toggle="dropdown"
                data-bs-display="static"
                data-bs-auto-close="outside"
                aria-expanded="false"
              >
                Structure concernée
              </button>
              <ul class="dropdown-menu">
                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_structures_0-top" class="form-check-input" name="structures" type="checkbox" value="4" />
                    <label for="id_structures_0-top" class="form-check-label">Association Numérique Exemple</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_structures_1-top" class="form-check-input" name="structures" type="checkbox" value="14" />
                    <label for="id_structures_1-top" class="form-check-label">Association Médiation Exemple</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_structures_2-top" class="form-check-input" name="structures" type="checkbox" value="3" />
                    <label for="id_structures_2-top" class="form-check-label">Association Mobilité Exemple</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_structures_3-top" class="form-check-input" name="structures" type="checkbox" value="5" />
                    <label for="id_structures_3-top" class="form-check-label">Association Microcrédit Exemple</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_structures_4-top" class="form-check-input" name="structures" type="checkbox" value="10" />
                    <label for="id_structures_4-top" class="form-check-label">Association Handicap Exemple</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_structures_5-top" class="form-check-input" name="structures" type="checkbox" value="6" />
                    <label for="id_structures_5-top" class="form-check-label">Communauté d'agglomération Exemple</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_structures_6-top" class="form-check-input" name="structures" type="checkbox" value="13" />
                    <label for="id_structures_6-top" class="form-check-label">Communauté de communes Exemple</label>
                  </div>
                </li>

                <li class="dropdown-item">
                  <div class="form-check">
                    <input id="id_structures_7-top" class="form-check-input" name="structures" type="checkbox" value="7" />
                    <label for="id_structures_7-top" class="form-check-label">Organisme de formation Exemple</label>
                  </div>
                </li>
              </ul>
            </div>

            <button type="button" class="btn btn-ico btn-dropdown-filter">
              <i class="ri-sound-module-fill fw-medium" aria-hidden="true"></i>
              <span>
                Tous les filtres
                <span id="all-filters-btn-orientations"></span>
              </span>
            </button>

            <div class="ms-md-auto" id="apply-list-filter-counter-orientations"></div>
          </div>
        </div>
      </div>

      <div class="s-section__row row">
        <div class="col-12">
          <div class="d-flex flex-column flex-md-row align-items-md-center mb-3 mb-md-4">
            <div class="flex-md-grow-1">
              <p class="mb-0" id="orientations-list-count">8 résultats</p>
            </div>
            <div class="flex-column flex-md-row mt-3 mt-md-0">
              <div class="w-lg-400px">
                <label class="visually-hidden" for="id_beneficiary">Nom de l’usager</label>
                <select name="beneficiary" data-placeholder="Nom de l’usager" class="form-select" id="id_beneficiary">
                  <option value="" selected></option>

                  <option value="19">DAVID Tom</option>

                  <option value="120">ROBERT Chloé</option>

                  <option value="2">DURAND Paul</option>

                  <option value="47">GARCIA Manon</option>
                </select>
              </div>
            </div>
          </div>

          <section aria-labelledby="orientations-list-count" id="orientations-section">
            <div class="table-responsive mt-3 mt-md-4">
              <table class="table table-hover table-sortable">
                <thead>
                  <tr>
                    <th scope="col">Orientation de</th>
                    <th scope="col">Statut</th>
                    <th scope="col">Émise le</th>
                    <th scope="col">Mise à jour le</th>
                    <th scope="col">Émetteur</th>
                    <th scope="col">Service concerné</th>
                    <th scope="col" class="text-end w-50px">
                      <span class="visually-hidden">Actions possibles sur les orientations</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">GARCIA Manon</a>
                    </td>
                    <td><span class="badge rounded-pill text-nowrap badge-sm bg-info">En cours de traitement</span></td>
                    <td>04/12/2026</td>
                    <td>06/12/2026</td>
                    <td>
                      <i class="ri-user-line me-1" aria-hidden="true"></i>
                      THOMAS Marc
                    </td>
                    <td>
                      <span class="d-block">Auto-école sociale et solidaire</span>
                      <span class="d-block">
                        <i class="ri-community-line" aria-hidden="true"></i>
                        Association Médiation Exemple
                      </span>
                    </td>
                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir l’orientation">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Voir l’orientation de GARCIA Manon"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">DURAND Paul</a>
                    </td>
                    <td><span class="badge rounded-pill text-nowrap badge-sm bg-info">En cours de traitement</span></td>
                    <td>05/12/2026</td>
                    <td>05/12/2026</td>
                    <td>
                      <i class="ri-user-line me-1" aria-hidden="true"></i>
                      THOMAS Marc
                    </td>
                    <td>
                      <span class="d-block">Plateforme mobilité</span>
                      <span class="d-block">
                        <i class="ri-community-line" aria-hidden="true"></i>
                        Association Mobilité Exemple
                      </span>
                    </td>
                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir l’orientation">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Voir l’orientation de DURAND Paul"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">DAVID Tom</a>
                    </td>
                    <td><span class="badge rounded-pill text-nowrap badge-sm bg-info">En cours de traitement</span></td>
                    <td>27/11/2026</td>
                    <td>01/12/2026</td>
                    <td>
                      <i class="ri-user-line me-1" aria-hidden="true"></i>
                      THOMAS Marc
                    </td>
                    <td>
                      <span class="d-block">Aide au financement de la mobilité</span>
                      <span class="d-block">
                        <i class="ri-community-line" aria-hidden="true"></i>
                        Association Microcrédit Exemple
                      </span>
                    </td>
                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir l’orientation">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Voir l’orientation de DAVID Tom"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">DAVID Tom</a>
                    </td>
                    <td><span class="badge rounded-pill text-nowrap badge-sm bg-success">Validée</span></td>
                    <td>23/11/2026</td>
                    <td>28/11/2026</td>
                    <td>
                      <i class="ri-user-line me-1" aria-hidden="true"></i>
                      THOMAS Marc
                    </td>
                    <td>
                      <span class="d-block">CléA numérique</span>
                      <span class="d-block">
                        <i class="ri-community-line" aria-hidden="true"></i>
                        Association Numérique Exemple
                      </span>
                    </td>
                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir l’orientation">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Voir l’orientation de DAVID Tom"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">DURAND Paul</a>
                    </td>
                    <td><span class="badge rounded-pill text-nowrap badge-sm bg-emploi-light text-primary">Expirée</span></td>
                    <td>23/10/2026</td>
                    <td>22/11/2026</td>
                    <td>
                      <i class="ri-user-line me-1" aria-hidden="true"></i>
                      ROUX Sarah
                    </td>
                    <td>
                      <span class="d-block">Plateforme d&#x27;évaluation linguistique et d&#x27;orientation</span>
                      <span class="d-block">
                        <i class="ri-community-line" aria-hidden="true"></i>
                        Communauté d'agglomération Exemple
                      </span>
                    </td>
                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir l’orientation">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Voir l’orientation de DURAND Paul"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">ROBERT Chloé</a>
                    </td>
                    <td><span class="badge rounded-pill text-nowrap badge-sm bg-emploi-light text-primary">Expirée</span></td>
                    <td>18/10/2026</td>
                    <td>17/11/2026</td>
                    <td>
                      <i class="ri-user-line me-1" aria-hidden="true"></i>
                      THOMAS Marc
                    </td>
                    <td>
                      <span class="d-block">Médiation numérique</span>
                      <span class="d-block">
                        <i class="ri-community-line" aria-hidden="true"></i>
                        Communauté de communes Exemple
                      </span>
                    </td>
                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir l’orientation">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Voir l’orientation de ROBERT Chloé"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">DAVID Tom</a>
                    </td>
                    <td><span class="badge rounded-pill text-nowrap badge-sm bg-danger">Déclinée</span></td>
                    <td>12/11/2026</td>
                    <td>15/11/2026</td>
                    <td>
                      <i class="ri-user-line me-1" aria-hidden="true"></i>
                      ROUX Sarah
                    </td>
                    <td>
                      <span class="d-block">Français Langue Étrangère</span>
                      <span class="d-block">
                        <i class="ri-community-line" aria-hidden="true"></i>
                        Organisme de formation Exemple
                      </span>
                    </td>
                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir l’orientation">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Voir l’orientation de DAVID Tom"></i>
                      </a>
                    </td>
                  </tr>

                  <tr class="align-top">
                    <td>
                      <a class="btn-link" href="#">GARCIA Manon</a>
                    </td>
                    <td><span class="badge rounded-pill text-nowrap badge-sm bg-success">Validée</span></td>
                    <td>07/11/2026</td>
                    <td>10/11/2026</td>
                    <td>
                      <i class="ri-user-line me-1" aria-hidden="true"></i>
                      ROUX Sarah
                    </td>
                    <td>
                      <span class="d-block">Aide humaine en compensation du handicap</span>
                      <span class="d-block">
                        <i class="ri-community-line" aria-hidden="true"></i>
                        Association Handicap Exemple
                      </span>
                    </td>
                    <td class="text-end w-50px">
                      <a class="btn btn-sm btn-secondary btn-ico-only" href="#" data-bs-toggle="tooltip" data-bs-title="Voir l’orientation">
                        <i class="ri-arrow-drop-right-line fs-lg" aria-label="Voir l’orientation de GARCIA Manon"></i>
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  </section>
</main>
`,i={name:`Candidatures vers des emplois`,render:n,parameters:{controls:{disable:!0},docs:{controls:{disable:!0},description:{story:`Onglet « Candidatures vers des emplois » : tableau triable avec statut, critères administratifs, éligibilité et pagination.`}}}},a={name:`Orientations vers des services`,render:r,parameters:{controls:{disable:!0},docs:{controls:{disable:!0},description:{story:`Onglet « Orientations vers des services » : tableau avec statut, dates, émetteur et service concerné (avec sa structure).`}}}},o=[`CandidaturesVersDesEmplois`,`OrientationsVersDesServices`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Candidatures vers des emplois",
  render: renderCandidatures,
  parameters: {
    controls: { disable: true },
    docs: {
      controls: { disable: true },
      description: {
        story: "Onglet « Candidatures vers des emplois » : tableau triable avec statut, critères administratifs, éligibilité et pagination.",
      },
    },
  },
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: "Orientations vers des services",
  render: renderOrientations,
  parameters: {
    controls: { disable: true },
    docs: {
      controls: { disable: true },
      description: {
        story: "Onglet « Orientations vers des services » : tableau avec statut, dates, émetteur et service concerné (avec sa structure).",
      },
    },
  },
}`,...a.parameters?.docs?.source}}}})))()}s();export{i as CandidaturesVersDesEmplois,a as OrientationsVersDesServices,o as __namedExportsOrder,t as default};