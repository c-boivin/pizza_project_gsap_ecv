# Projet final GSAP – M1 ECV Bordeaux

Refonte du site de la **Pizzeria Mons et Merveilles** ([https://www.pizzeria-mons-et-merveilles.fr/](https://www.pizzeria-mons-et-merveilles.fr/)).<br>
Contenu et images réutilisés du site existant, avec une DA autour de la pizza et de l’Italie.

---

## Structure et éléments du projet

1) **Structure du projet**<br>
Architectures des projets du cours (m1-2025)

2) **Preloader**<br> 
Animation : Pizza qui se construit en layers successifs + apparition du logo <br>
–> Cours m1-2025-preloader – timeline GSAP, stagger + génération par IA des éléments en CSS

3) **Transitions de page**<br> 
Nappe damier rouge/blanc d'un restaurant italien qui apparaît du haut vers le bas <br>
–> Cours m1-2025-page-transitions – Barba.js

4) **Smooth scroll**<br> 
Scrolling agréable <br>
–> Cours – Lenis + liaison ScrollTrigger

5) **Text reveal / animations au scroll** (Accueil)<br>
Titres et paragraphes descriptifs qui apparaissent au scroll <br>
-> Cours – SplitText, ScrollTrigger

6) **Scroll horizontal** (Accueil)<br>
Scroll horizontal avec parallax qui présente les grandes catégories de pizzas <br>
-> Cours m1-2025-horizontal-scroll

7) **Pizza tournante** (Menu)<br>
Animation: pizzas/image qui tourne <br>
Inspiration Awwwards : [Crafto Pizza Parlor](https://crafto.themezaa.com/pizza-parlor/)

8) **Cartes empilées** (galerie)<br>
Animation : Carte empilées/carroussel <br>
–> Timeline ScrollTrigger, pin + scrub <br>
Inspiration Awwwards : [Aurora Agency](https://www.awwwards.com/inspiration/card-stack-aurora-agency) <br>
Implémenté grâce à : https://gsap.com/community/forums/topic/42431-gsap-carousel/

9) **Curseur personnalisé**<br>
Un pizzaiolo qui suit notre curseur <br>
–> Cours – mouse-follower, avec l'image modifiée <br>
Source image : https://fr.pngtree.com/freepng/italian-chef-hoiding-a-hot-pizza-on-wooden-tray-3d-cartoon-style-transparent-background_23198489.html

---

## Outils

- **GSAP** (ScrollTrigger, SplitText) – animations
- **Lenis** – smooth scroll
- **Barba.js** – transitions entre pages
- **Sass** – styles
- **Vite** – build et dev
- **mouse-follower** – curseur personnalisé