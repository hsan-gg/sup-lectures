#include <stdio.h>
#include <string.h>

typedef struct {
    int numero;
    char nom[32], prenom[32];
    int jour, mois, annee;
    char sexe;                 /* 'F' ou 'M' */
} Etudiant;

static void saisir(void)
{
    FILE *f = fopen("Etudiant.txt", "w");
    if (f == NULL) { perror("Etudiant.txt"); return; }
    int n;
    printf("Nombre d'étudiants : ");
    if (scanf("%d", &n) != 1) { fclose(f); return; }
    for (int i = 0; i < n; i++) {
        Etudiant e;
        printf("numero nom prenom jj mm aaaa sexe(F/M) : ");
        if (scanf("%d %31s %31s %d %d %d %c", &e.numero, e.nom, e.prenom,
                  &e.jour, &e.mois, &e.annee, &e.sexe) != 7) break;
        fprintf(f, "%d %s %s %d %d %d %c\n", e.numero, e.nom, e.prenom,
                e.jour, e.mois, e.annee, e.sexe);
    }
    fclose(f);
}

static int lire(FILE *f, Etudiant *e)
{
    return fscanf(f, "%d %31s %31s %d %d %d %c", &e->numero, e->nom, e->prenom,
                  &e->jour, &e->mois, &e->annee, &e->sexe) == 7;
}

static void ecrire(FILE *f, const Etudiant *e)
{
    fprintf(f, "%d %s %s %d %d %d %c\n", e->numero, e->nom, e->prenom,
            e->jour, e->mois, e->annee, e->sexe);
}

static void eclater(void)
{
    FILE *in = fopen("Etudiant.txt", "r");
    FILE *fem = fopen("feminin.txt", "w");
    FILE *mas = fopen("masculin.txt", "w");
    if (in == NULL || fem == NULL || mas == NULL) {
        perror("ouverture");
        if (in) fclose(in);
        if (fem) fclose(fem);
        if (mas) fclose(mas);
        return;
    }
    Etudiant e;
    while (lire(in, &e)) ecrire(e.sexe == 'F' ? fem : mas, &e);
    fclose(in); fclose(fem); fclose(mas);
}

/* a est plus jeune que b : date de naissance plus tardive */
static int plusJeune(const Etudiant *a, const Etudiant *b)
{
    if (a->annee != b->annee) return a->annee > b->annee;
    if (a->mois != b->mois) return a->mois > b->mois;
    return a->jour > b->jour;
}

static void plusJeuneDuFichier(const char *nom, const char *titre)
{
    FILE *f = fopen(nom, "r");
    if (f == NULL) { perror(nom); return; }
    Etudiant e, best;
    int trouve = 0;
    while (lire(f, &e))
        if (!trouve || plusJeune(&e, &best)) { best = e; trouve = 1; }
    fclose(f);
    printf("%s : ", titre);
    if (trouve) ecrire(stdout, &best);
    else printf("aucun enregistrement\n");
}

int main(void)
{
    saisir();
    eclater();
    plusJeuneDuFichier("masculin.txt", "Plus jeune étudiant");
    plusJeuneDuFichier("feminin.txt", "Plus jeune étudiante");
    return 0;
}
