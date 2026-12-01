import React from "react";
import clsx from "clsx";
import styles from "./styles.module.css";

// Écrans du guide de migration dessinés en code : données fictives, donc aucun
// nom de client ni identifiant réel dans la doc.

const Icon = ({ children, size = 16, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" {...props}>
    {children}
  </svg>
);

const Folder = () => (
  <Icon>
    <path d="M1 3.5h5l1.3 1.6H15v8.4H1z" fill="#e2b84c" stroke="#b98d22" strokeWidth=".7" />
    <path d="M1 6.2h14v7.3H1z" fill="#f7dc8c" stroke="#b98d22" strokeWidth=".7" />
  </Icon>
);
const Plus = () => <path d="M12 8.5v6M9 11.5h6" stroke="#3c9a2c" strokeWidth="2.4" />;
const FolderPlus = () => (
  <Icon>
    <path d="M1 3h4.6l1.2 1.5H14v8.2H1z" fill="#f7dc8c" stroke="#b98d22" strokeWidth=".7" />
    <Plus />
  </Icon>
);
const FilePlus = () => (
  <Icon>
    <path d="M3 1h6.5L13 4.5V15H3z" fill="#fff" stroke="#8b95a1" />
    <Plus />
  </Icon>
);
const FileIcon = () => (
  <Icon>
    <path d="M3 1h6.5L13 4.5V15H3z" fill="#fff" stroke="#8b95a1" />
    <path d="M5.2 7.5h5.6M5.2 10h5.6M5.2 12.4h3.6" stroke="#a9b3be" />
  </Icon>
);
const Pencil = () => (
  <Icon size={14}>
    <path d="M2 14l.8-3.6L11 2.2l2.8 2.8-8.2 8.2z" fill="#444" />
  </Icon>
);
const Trash = () => (
  <Icon size={14}>
    <path d="M3.5 5h9l-.8 10H4.3zM2.5 3h11v1.4h-11zM6 1.6h4V3H6z" fill="#8a8a8a" />
  </Icon>
);
const Refresh = () => (
  <Icon>
    <path d="M13 8a5 5 0 1 1-1.6-3.7" fill="none" stroke="#3c78b5" strokeWidth="2" />
    <path d="M13.6 1.6v4h-4z" fill="#3c78b5" />
  </Icon>
);
const Upload = () => (
  <Icon>
    <path d="M8 1l4 4.5H9.5V10h-3V5.5H4z" fill="#3c78b5" />
    <path d="M2 11h12v4H2z" fill="#c3c9d0" stroke="#8b95a1" strokeWidth=".7" />
  </Icon>
);

// Zone à repérer, avec la pastille du numéro d'action.
function Mark({ n, children, className }) {
  return (
    <span className={clsx(styles.mark, className)}>
      {children}
      {n ? <span className={styles.bubble}>{n}</span> : null}
    </span>
  );
}

function Frame({ url, label, children }) {
  return (
    <figure className={styles.figure} role="img" aria-label={label}>
      <div className={styles.scroll}>
        <div className={styles.window} aria-hidden="true">
          <div className={styles.chrome}>
            <i /> <i /> <i />
            <span className={styles.url}>{url}</span>
          </div>
          {children}
        </div>
      </div>
    </figure>
  );
}

/* ------------------------------------------------------- FTP Infomaniak */

const row = (name, extra) => ({ name, type: "Dossier", date: "12/11/2026 09:14", ...extra });

function Ftp({ path, rows, newFolder, trash, drop, tree = "sites" }) {
  const NewFolder = newFolder ? Mark : React.Fragment;
  return (
    <div className={styles.ftp}>
      <div className={styles.ftpHead}>
        <b className={styles.ikLogo}>infomaniak</b>
        <span className={styles.ftpInput}>xxxx.ftp.infomaniak.com</span>
        <span className={styles.ftpInput}>xxxx_temp_1</span>
        <span className={styles.ftpBtn}>⏻ Deconnexion</span>
        <span className={styles.ftpLogo}>
          FTP<small>MANAGER</small>
        </span>
      </div>
      <div className={styles.ftpBar}>
        <span className={styles.ftpBtn}><Refresh /></span>
        <span className={clsx(styles.ftpInput, styles.ftpPath)}>{path}</span>
        <NewFolder {...(newFolder ? { n: newFolder } : {})}>
          <span className={styles.ftpBtn}><FolderPlus /></span>
        </NewFolder>
        <span className={styles.ftpBtn}><FilePlus /></span>
        <span className={styles.ftpBtn}><Upload /> Envoyer des fichiers</span>
      </div>
      <div className={styles.ftpBody}>
        <div className={styles.ftpTree}>
          <span><Folder /> /</span>
          {["backups", "ik-logs", "sites", "stats", "tmp", "web"].map((d) => (
            <React.Fragment key={d}>
              <span className={clsx(styles.ftpNode, d === tree && styles.ftpOn)}>▸ <Folder /> {d}</span>
              {d === "sites" && tree === "sakuralab" ? (
                <span className={clsx(styles.ftpNode, styles.ftpSub, styles.ftpOn)}>▸ <Folder /> sakuralab</span>
              ) : null}
            </React.Fragment>
          ))}
        </div>
        <div className={styles.ftpList}>
          <div className={clsx(styles.ftpRow, styles.ftpTh)}>
            <span className={styles.box} /><span /><span>Nom</span><span>Type</span><span>Date de modification</span><span>Actions</span>
          </div>
          {rows.map((r) => (
            <div key={r.name} className={clsx(styles.ftpRow, r.on && styles.ftpOn)}>
              <span className={styles.box} />
              {r.type === "Dossier" ? <Folder /> : <FileIcon />}
              <span className={styles.ftpName}>
                {r.mark ? <Mark n={r.mark}>{r.name}</Mark> : r.edit ? <span className={styles.ftpEdit}>{r.edit}</span> : r.name}
                {r.pencil ? <Mark n={r.pencil}><Pencil /></Mark> : null}
              </span>
              <span>{r.type}</span>
              <span>{r.date}</span>
              <span>{r.trash && trash ? <Mark n={trash}><Trash /></Mark> : <Trash />}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.ftpTh2}><span>Fichier</span><span>Destination</span><span>Progression</span></div>
      {Array.isArray(drop?.files) ? (
        <Mark n={drop.n} className={styles.block}>
          <div className={styles.ftpDrop}>
            {drop.files.map((f) => (
              <span key={f} className={styles.ftpXfer}>
                <span>{f}</span><span>{path}</span><span className={styles.bar}><i /></span>
              </span>
            ))}
          </div>
        </Mark>
      ) : (
        <div className={clsx(styles.ftpDrop, styles.ftpDropText)}>
          Vous pouvez glisser deposer vos fichiers ici<br />Destination : {path}
        </div>
      )}
    </div>
  );
}

const other = [row("exemple-a.ch"), row("exemple-b.ch"), row("exemple-c.ch")];

/* ------------------------------------------------------------ phpMyAdmin */

const tables = ["wp_commentmeta", "wp_comments", "wp_links", "wp_options", "wp_postmeta", "wp_posts", "wp_termmeta", "wp_users"];

function Pma({ confirm }) {
  return (
    <div className={styles.pma}>
      <div className={styles.pmaSide}>
        <b className={styles.pmaLogo}>php<em>MyAdmin</em></b>
        <Mark n={confirm ? undefined : 1}><span className={styles.pmaDb}>⛁ xxxx_sakuralab</span></Mark>
        {tables.slice(0, 7).map((t) => <span key={t} className={styles.pmaT}>▦ {t}</span>)}
      </div>
      <div className={styles.pmaMain}>
        <div className={styles.pmaCrumb}>🖥 Serveur : xxxx.myd.infomaniak.com » ⛁ Base de données : <b>xxxx_sakuralab</b></div>
        <div className={styles.pmaTabs}>
          {["Structure", "SQL", "Rechercher", "Requête", "Exporter", "Importer", "Opérations"].map((t, i) => (
            <span key={t} className={i === 0 && !confirm ? styles.pmaTabOn : undefined}>{t}</span>
          ))}
        </div>
        {confirm ? (
          <div className={styles.pmaConfirm}>
            <b>Voulez-vous vraiment exécuter la requête suivante ?</b>
            <code>DROP TABLE `wp_commentmeta`, `wp_comments`, `wp_links`, `wp_options`, `wp_postmeta`, `wp_posts`, …</code>
            <span><span className={styles.boxOn}>✓</span> Activer la vérification des clés étrangères</span>
            <span className={styles.right}>
              <Mark n={4}><span className={styles.pmaBtn}>Oui</span></Mark>
              <span className={styles.pmaBtn}>Non</span>
            </span>
          </div>
        ) : (
          <>
            <div className={clsx(styles.pmaRow, styles.pmaTh)}><span /><span>Table</span><span>Action</span><span>Lignes</span><span>Taille</span></div>
            {tables.map((t, i) => (
              <div key={t} className={styles.pmaRow}>
                <span className={styles.boxOn}>✓</span><b>{t}</b>
                <span>Parcourir&ensp;Structure&ensp;Vider&ensp;<i className={styles.red}>Supprimer</i></span>
                <span>{[0, 1, 0, 132, 2, 3, 0, 1][i]}</span><span>16,0 kio</span>
              </div>
            ))}
            <div className={styles.pmaFoot}>
              <Mark n={2}><span><span className={styles.boxOn}>✓</span> Tout cocher</span></Mark>
              <i>Avec la sélection :</i>
              <Mark n={3}><span className={styles.select}>Supprimer ▾</span></Mark>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------- Installeur Duplicator */

function DupHead({ step }) {
  return (
    <div className={styles.dupHead}>
      <b>⚙ Duplicator</b>
      <span>{step}</span>
    </div>
  );
}

function Installer({ scene }) {
  if (scene === "done") {
    return (
      <div className={styles.dup}>
        <DupHead step="Step 2 of 2: Test Site" />
        <div className={styles.dupBody}>
          <div className={styles.dupSection}>Admin Login</div>
          <div className={styles.dupLogin}>
            <Mark n={5}><span className={styles.dupBtn}>Ⓦ Admin Login</span></Mark>
            <span><span className={styles.boxOn}>✓</span> Auto delete installer files after login</span>
          </div>
          <div className={styles.dupSection}>Review</div>
          <span className={styles.dupNote}>Install report : 0 erreur</span>
        </div>
      </div>
    );
  }
  if (scene === "confirm") {
    return (
      <div className={styles.dup}>
        <DupHead step="Step 1 of 2: Deployment" />
        <div className={styles.dupBody}>
          <div className={styles.dupSection}>Validation <span className={styles.good}>Pass</span></div>
          <div className={styles.dupSection}>Terms &amp; Notices</div>
          <span><Mark n={3}><span><span className={styles.boxOn}>✓</span> I have read and accept all terms &amp; notices</span></Mark></span>
          <span className={styles.right}><Mark n={4}><span className={styles.dupBtn}>Next ▸</span></Mark></span>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.dup}>
      <DupHead step="Step 1 of 2: Deployment" />
      <div className={styles.dupBody}>
        <div className={styles.dupSection}>Setup</div>
        <b>Database Connection</b>
        <Mark n={1} className={styles.block}>
          <div className={styles.dupForm}>
            {[
              ["Action", "Empty Database", ""],
              ["Host", "xxxx.myd.infomaniak.com", "DB_HOST"],
              ["Database", "xxxx_sakuralab", "DB_NAME"],
              ["User", "xxxx_sakuralab", "DB_USER"],
              ["Password", "••••••••••••", "DB_PASSWORD"],
            ].map(([k, v, c]) => (
              <React.Fragment key={k}>
                <span>{k}:</span><span className={styles.field}>{v}{k === "Action" ? <i>▾</i> : null}</span>
                <span className={styles.hint}>{c ? `← ${c}` : ""}</span>
              </React.Fragment>
            ))}
          </div>
        </Mark>
        <div className={styles.dupSection}>Validation</div>
        <span className={styles.right}><Mark n={2}><span className={styles.dupBtn}>Validate</span></Mark></span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- WordPress */

function Wp() {
  return (
    <div className={styles.wp}>
      <div className={styles.wpBar}>Ⓦ&ensp;⌂ Sakuralab&ensp;＋ Créer<span>Bonjour, Agence BB</span></div>
      <div className={styles.wpBody}>
        <div className={styles.wpMenu}>
          {["Tableau de bord", "Articles", "Médias", "Pages", "Apparence", "Extensions", "Comptes", "Outils"].map((m) => <span key={m}>{m}</span>)}
          <span className={styles.wpOn}><Mark n={1}>Réglages</Mark></span>
          <span className={styles.wpSub}>Général</span>
          <span className={styles.wpSub}><Mark n={2}>Lecture</Mark></span>
          <span className={styles.wpSub}>Permaliens</span>
        </div>
        <div className={styles.wpMain}>
          <span className={styles.wpTitle}>Options de lecture</span>
          <div className={styles.wpForm}>
            <b>Les pages du site doivent afficher au plus</b><span><span className={styles.wpNum}>10</span> articles</span>
            <b>Visibilité par les moteurs de recherche</b>
            <span>
              <Mark n={3}><span><span className={styles.box} /> Demander aux moteurs de recherche de ne pas indexer ce site</span></Mark>
              <small>La case doit être décochée.</small>
            </span>
          </div>
          <span><Mark n={4}><span className={styles.wpBtn}>Enregistrer les modifications</span></Mark></span>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- scènes */

const FTP_URL = "manager.infomaniak.com/ftp";
const PMA_URL = "mysql.infomaniak.com (phpMyAdmin)";

const SCENES = {
  "ftp-sites": ["Web FTP : ouvrir le dossier sites à la racine", FTP_URL,
    <Ftp path="/" tree="" rows={[row("backups"), row("ik-logs"), row("sites", { on: true, mark: 1 }), row("stats"), row("tmp"), row("web")]} />],
  "ftp-find": ["Web FTP : le dossier sakuralab dans sites", FTP_URL,
    <Ftp path="/sites" rows={[...other, row("sakuralab", { on: true, mark: 1 })]} />],
  "ftp-rename": ["Web FTP : renommer sakuralab en old_sakuralab avec le crayon", FTP_URL,
    <Ftp path="/sites" rows={[...other, row("sakuralab", { on: true, edit: "old_sakuralab", pencil: 1 })]} />],
  "ftp-new": ["Web FTP : créer un nouveau dossier sakuralab", FTP_URL,
    <Ftp path="/sites" newFolder={1} rows={[...other, row("old_sakuralab"), row("sakuralab", { on: true, mark: 2 })]} />],
  "ftp-upload": ["Web FTP : archive et installer.php déposés dans le nouveau dossier sakuralab", FTP_URL,
    <Ftp path="/sites/sakuralab" tree="sakuralab"
      drop={{ n: 1, files: ["20261201_sakuralab_…_archive.zip", "installer.php"] }}
      rows={[
        row("20261201_sakuralab_…_archive.zip", { type: "ZIP", on: true, date: "01/12/2026 11:20" }),
        row("installer.php", { type: "PHP", on: true, date: "01/12/2026 11:20" }),
      ]} />],
  "ftp-delete": ["Web FTP : supprimer le dossier old_sakuralab avec la corbeille", FTP_URL,
    <Ftp path="/sites" trash={1} rows={[...other, row("old_sakuralab", { on: true, trash: true }), row("sakuralab")]} />],
  "pma-select": ["phpMyAdmin : cocher toutes les tables puis choisir Supprimer", PMA_URL, <Pma />],
  "pma-confirm": ["phpMyAdmin : confirmer la suppression des tables", PMA_URL, <Pma confirm />],
  "installer-db": ["Installeur Duplicator : accès à la base de destination, puis Validate", "sakuralab.ch/installer.php", <Installer />],
  "installer-confirm": ["Installeur Duplicator : validation réussie, accepter puis Next", "sakuralab.ch/installer.php", <Installer scene="confirm" />],
  "installer-done": ["Installeur Duplicator : installation terminée, bouton Admin Login", "sakuralab.ch/installer.php", <Installer scene="done" />],
  "wp-reading": ["WordPress : Réglages, Lecture, case de non-indexation décochée", "sakuralab.ch/wp-admin/options-reading.php", <Wp />],
};

export default function MigrationScreen({ scene }) {
  const [label, url, content] = SCENES[scene];
  return <Frame label={label} url={url}>{content}</Frame>;
}
