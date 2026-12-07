# Portfolio - Vassili Nakov

Portfolio personnel bilingue (**Français / Anglais**), moderne et minimaliste, conçu sans framework lourd pour être facile à maintenir en local et hébergeable gratuitement sur **GitHub Pages**.

---

## 1. Prévisualiser le site en local (100 % privé)

Tant que tu travailles dessus, le site reste uniquement sur ton ordinateur. Pour l'ouvrir dans ton navigateur :

```powershell
npm run dev
```

Puis ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur.  
*(Appuie sur `Ctrl + C` dans le terminal pour arrêter le serveur local.)*

---

## 2. Comment ajouter un nouveau projet plus tard

Tout le contenu du site est séparé du code HTML/CSS dans le dossier `data/` :

- **`data/projects.js`** : Contient la liste de tes projets. Un modèle commenté se trouve tout en bas du fichier : il suffit de copier-coller un bloc pour ajouter un projet (avec ou sans fiche technique détaillée `caseStudy`).
- **`data/profile.js`** : Contient ton en-tête, ta présentation, tes expériences professionnelles, ta formation et tes compétences en FR et EN.
- **`assets/images/`** : Glisse ici tes captures d'écran, GIFs ou courtes vidéos `.mp4` (ex. `assets/images/maestro-miroir-gameplay-loop.mp4`) puis renseigne les chemins dans `image` et `gallery` du projet correspondant dans `data/projects.js`.

> **Note confidentialité** : Le dossier `_sources/` (qui contient tes CV PDF avec ton numéro de téléphone ainsi que le GDD et la doc technique complète de *Maestro Miroir*) est listé dans `.gitignore`. Il ne sera **jamais** envoyé en ligne sur GitHub.

---

## 3. Publier gratuitement sur GitHub Pages (quand le site sera prêt)

Le jour où tu souhaiteras le mettre en ligne pour mettre le lien dans ton CV :

1. Crée un nouveau dépôt public sur ton compte GitHub (`https://github.com/V4ssiliN`), par exemple nommé **`V4ssiliN.github.io`** (pour avoir l'adresse directe `https://v4ssilin.github.io`) ou **`portfolio`** (pour `https://v4ssilin.github.io/portfolio`).
2. Dans ce dossier `C:\Users\nakovv\Portfolio`, exécute :
   ```powershell
   git init
   git branch -M main
   git add .
   git commit -m "Initial portfolio version"
   git remote add origin https://github.com/V4ssiliN/NOM_DU_DEPOT.git
   git push -u origin main
   ```
3. Sur GitHub, ouvre ton dépôt → **Settings** → **Pages** :
   - Dans **Source**, choisis **Deploy from a branch**.
   - Sélectionne la branche **`main`** et le dossier **`/ (root)`**, puis clique sur **Save**.
4. Après 1 minute, ton portfolio sera accessible gratuitement en `https://` ! Pour le mettre à jour plus tard, il suffira de faire `git add .`, `git commit -m "Ajout d'un projet"` et `git push`.
