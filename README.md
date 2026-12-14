# Démos e-Thunder · artisans du bâtiment

Site de démonstration hébergé sur Vercel : 5 métiers × 3 styles, avec une animation « avant / après » du chantier.

- `/plombier-1` … `/menuisier-3` : les 15 modèles.
- `/d/<slug>` : démo personnalisée d'un prospect, lue dans `p/<slug>.json`.
- `?e=Nom&v=Ville&t=Téléphone` : personnalisation rapide par lien.

Format d'une fiche prospect (`p/<slug>.json`) :

```json
{"m":"plombier","s":1,"e":"Nom de l'entreprise","v":"Ville","t":"06 00 00 00 00","z":["Commune 1","Commune 2"]}
```
