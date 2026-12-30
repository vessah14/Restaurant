-- Crée le premier administrateur sur PostgreSQL. Inutile si l'API démarre avec Database__ApplyMigrations=true.
-- L'e-mail et le mot de passe viennent des variables d'environnement Admin__Email et Admin__MotDePasse.
-- Ne modifie jamais un compte existant. Exécution : psql "<connexion>" -f create_default_admin.sql

\set admin_email ''
\set admin_mdp ''
\getenv admin_email Admin__Email
\getenv admin_mdp Admin__MotDePasse

SELECT trim(:'admin_email') <> '' AND trim(:'admin_mdp') <> '' AS admin_defini \gset

\if :admin_defini
CREATE EXTENSION IF NOT EXISTS pgcrypto;

INSERT INTO "Utilisateurs" ("Nom", "Prenom", "Email", "MotDePasseHash", "Role", "Actif", "DateCreation")
SELECT 'admin', 'Admin', trim(:'admin_email'), crypt(:'admin_mdp', gen_salt('bf', 11)), 'admin', true, NOW()
WHERE NOT EXISTS (SELECT 1 FROM "Utilisateurs" WHERE "Role" = 'admin');
\else
\warn 'Aucun compte administrateur créé : définissez Admin__Email et Admin__MotDePasse.'
\endif
