#include <stdio.h>
#include <string.h>

#define NB_MOIS 12
#define N 3

struct point {
    float x, y; /* les champs se declarent comme des variables */
    double z;
}; /* ne pas oublier le point-virgule */

typedef struct point Point3D; /* Point3D est un autre nom de struct point */

struct Adresse {
    char rue[100];
    char ville[50];
    int code_postal;
};

typedef struct {
    int id;
    char nom[50];
    char prenom[50];
    float salaire;
    struct Adresse adresse;               /* structure dans une structure */
    int heures_travaillees[NB_MOIS];      /* tableau dans une structure */
} Employe;

typedef struct {
    char nom[50];
    int telephone;
    char email[50];
} Etudiant;

/* passage par valeur : la fonction recoit une copie de toute la structure */
void afficher_point(Point3D p) {
    printf("(%.2f, %.2f, %.2f)\n", p.x, p.y, p.z);
}

/* passage par adresse : la fonction modifie la structure de l'appelant */
void homothetie(Point3D *p, double k) {
    p->x *= (float)k;
    p->y *= (float)k;
    p->z *= k;
}

int main(void) {
    struct point P = {1.5f, 2.5f, 2.0}; /* initialisation dans l'ordre des champs */
    Point3D Q = P;                      /* l'affectation copie tous les champs */

    homothetie(&Q, 3);
    afficher_point(P); /* P inchange */
    afficher_point(Q);

    Employe e = {7, "Ben Salah", "Amira", 2500.0f,
                 {"12 rue de Carthage", "Ariana", 2083},
                 {160, 152, 170, 165, 158, 162, 150, 140, 168, 171, 166, 160}};
    int total = 0;
    for (int m = 0; m < NB_MOIS; m++)
        total += e.heures_travaillees[m];
    printf("%s %s, %s %d : %d h sur l'annee\n", e.prenom, e.nom,
           e.adresse.ville, e.adresse.code_postal, total);

    Etudiant repertoire[N] = {
        {"ahmed", 55224466, "ahmed@supcom.tn"},
        {"salma", 22113344, "salma@supcom.tn"},
        {"youssef", 98765432, "youssef@supcom.tn"},
    };
    Etudiant *pe = &repertoire[1]; /* pointeur sur une structure */
    strcpy(pe->nom, "salma b."); /* pe->nom equivaut a (*pe).nom */
    for (int i = 0; i < N; i++)
        printf("Etudiant %d : %s | %d | %s\n", i + 1, repertoire[i].nom,
               repertoire[i].telephone, repertoire[i].email);

    printf("sizeof(struct point) = %zu, sizeof(Etudiant) = %zu\n",
           sizeof(struct point), sizeof(Etudiant));
    return 0;
}
