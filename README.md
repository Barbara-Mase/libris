# Libris

Libris, site communautaire de listing de livres

Ce site a été réalisé dans le cadre d'une formation en développement web dispensée par la 3W Academy. 

- Libris permet d'effectuer une recherche de livres, de cliquer sur un résultat pour ouvrir une page affichant le livre en détail, de l'ajouter en favori et de poster un commentaire. 
- Un système d'inscription via une adresse email permet de retrouver sa liste de favoris et ses commentaires. 
- Le compte utilisateur rend possible de choisir un pseudonyme et d'écrire une présentation. 
- Les comptes administrateurs permettent d'accéder à une partie back-office à des fins de modération. 

## API

- Libris s'appuie sur l'API d'Openlibrary (documentation disponible ici : https://openlibrary.org/developers/api) qui permet d'obtenir les métadonnées de livres présents dans leur base de données.
- Des scripts Javascript permettent d'interroger l'API via un formulaire de recherche présent en page d'accueil.
- Les informations récupérées depuis cette API sont les suivantes : titre, auteur, année de parution. Ces informations sont conservées en base de données. 
- Une seconde API fournie par OpenLibrary permet d'obtenir les couvertures de ces livres.
- Le filtre de langue de l'API n'étant pas fiable et renvoyant des ouvrages dans toutes les langues, le site a été développé pour des soucis de cohérence avec les résultats de recherche.


## Stack technique

- PHP 8.3
- HTML/CSS
- Sass (SCSS)
- PHPUnit (test)
- JavaScript
- SQL
- Composer

## Structure

### Front-end

- dossier `templates` : contient le code html 
- dossier `assets/css` : contient les feuilles de style
- dossier `assets/fonts` : contient les fichiers de polices K2D. Ces polices ont été téléchargées car K2D n'est pas disponible via un import url
- dossier `assets/img` : contient le logo du site et les images intégrées dans les boutons servant à ajouter un livre en favori
- dossier `assets/js/api` : contient les scripts JavaScript permettant l'interrogation des APIs
- dossier `assets/js` : contient les scripts permettant l'animation du menu burger et l'appel des fonctions JavaScript nécessaires à la recherche des livres

### Back-end

- dossier `services` : contient Router.php qui permet de repartir les requêtes du front-end jusqu'aux différentes fonctions PHP ainsi que le gestionnaire de token présent à des fins de sécurité
- dossier `controllers` : contient les méthodes permettant de répartir les informations entre la base de données et l'affichage
- dossier `managers` : contient les scripts permettant l'interrogation de la base de données
- dossier `models` : contient les modèles permettant de structurer les données


### Base de données
- La base de données est gérée par MySQL et interrogée par SQL
- Les informations de connexion à la base de données sont issues d'un fichier .env
- Elle contient les métadonnées des livres et les informations utilisateurs (pseudonyme, adresse email, mot de passe, liste de favoris, commentaires)

## Sécurité 
- Token CSRF
- Mots de passe hashé en base de données
- Rôle utilisateur concédant certaines autorisations
- Informations de connexion à la base de données stockées dans un fichier .env non versionné par Git (voir le fichier d'exemple `.env.example`)
- Requêtes préparées (PDO)
- Échappement des sorties contre le XSS.

## Installation

### Prérequis 
- Composer
- PHP 8.3
- MySQL 8.4
- Apache
- Sass

### Étapes d'installation 
- Éxecuter la commande `composer install` dans Powershell ou dans l'invite de commande
- Cloner le dépôt
- Rentrez les informations de connexion à votre base de données dans un fichier .env (voir fichier d'exemple .env.example). Ne pas versionner ce fichier dans GitHub pour des raisons de sécurité
- Commande pour compiler le scss dans votre IDE : `sass --watch style.scss style.css`
- Pour la création d'un compte administrateur, modifier la colonne role dans la table `users` en ADMIN

### Création de la base de données

- Dans votre SGBD, copiez le script suivant et executez-le
  
```sql
CREATE DATABASE IF NOT EXISTS libris
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE libris;

-- Table des livres
CREATE TABLE books (
book_id      INT          NOT NULL AUTO_INCREMENT,
book_key     VARCHAR(255) NOT NULL,
title        VARCHAR(255) NOT NULL,
author       VARCHAR(255) NOT NULL,
publish_year INT          NULL,
cover_id     INT          NULL,
PRIMARY KEY (book_id),
UNIQUE KEY uq_books_book_key (book_key)
) ENGINE=InnoDB;

-- Table des utilisateurs
CREATE TABLE users (
user_id           INT          NOT NULL AUTO_INCREMENT,
username          VARCHAR(255) NOT NULL,
password          VARCHAR(255) NOT NULL, -- stocker un hash (password_hash), jamais le mot de passe en clair
intro             VARCHAR(5000) NULL,
registration_date DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
email             VARCHAR(255) NOT NULL,
last_login        DATETIME     NULL,
role              VARCHAR(255) NOT NULL DEFAULT 'user',
PRIMARY KEY (user_id),
UNIQUE KEY uq_users_email (email),
UNIQUE KEY uq_users_username (username)
) ENGINE=InnoDB;

-- Table des commentaires
CREATE TABLE comments (
com_id       INT           NOT NULL AUTO_INCREMENT,
book_id      INT           NOT NULL,
user_id      INT           NOT NULL,
title        VARCHAR(255)  NOT NULL,
content      VARCHAR(8000) NOT NULL,
publish_date DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
PRIMARY KEY (com_id),
KEY idx_comments_book_id (book_id),
KEY idx_comments_user_id (user_id),
CONSTRAINT fk_comments_book
FOREIGN KEY (book_id) REFERENCES books (book_id)
ON DELETE CASCADE ON UPDATE CASCADE,
CONSTRAINT fk_comments_user
FOREIGN KEY (user_id) REFERENCES users (user_id)
ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- Table de liaison : favoris des utilisateurs
CREATE TABLE books_users (
book_id INT NOT NULL,
user_id INT NOT NULL,
PRIMARY KEY (book_id, user_id),
KEY idx_books_users_user_id (user_id),
CONSTRAINT fk_books_users_book
FOREIGN KEY (book_id) REFERENCES books (book_id)
ON DELETE CASCADE ON UPDATE CASCADE,
CONSTRAINT fk_books_users_user
FOREIGN KEY (user_id) REFERENCES users (user_id)
ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;
```
Ce site web a été développé par Barbara Mase en 2026
Sa création a été rendue possible grâce aux APISs d'OpenLibrary (https://openlibrary.org/developers/api)



