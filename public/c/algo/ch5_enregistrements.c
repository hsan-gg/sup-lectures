#include <stdio.h>
#include <string.h>

typedef struct {
    int jj, mm, aa;
} Date;

typedef struct {
    int num_ord;
    char code[8];
    char np[30];
    Date date_nais; /* champ qui est lui-même un enregistrement */
    double moy;
} Eleve;

#define N 3

void afficher(const Eleve *e) {
    printf("%d %s %s %02d/%02d/%d %.2f\n", e->num_ord, e->code, e->np, e->date_nais.jj,
           e->date_nais.mm, e->date_nais.aa, e->moy);
}

int main(void) {
    Eleve t[N] = {{1, "A10120", "Gabsi Sami", {10, 12, 1991}, 14.5},
                  {2, "A10121", "Ben Ali Sana", {3, 5, 1992}, 16},
                  {3, "A10122", "Trabelsi Omar", {21, 9, 1990}, 9.75}};
    Eleve e1 = t[0]; /* affectation globale : tous les champs sont recopiés */
    double s = 0;

    e1.moy += 1;
    printf("copie : %.2f, original : %.2f\n", e1.moy, t[0].moy);
    for (int i = 0; i < N; i++) {
        afficher(&t[i]);
        s += t[i].moy;
    }
    printf("moyenne generale = %.4f\n", s / N);
    /* une comparaison d'enregistrements se fait champ par champ */
    printf("memes eleves : %d\n", strcmp(t[0].code, e1.code) == 0 && t[0].num_ord == e1.num_ord);
    return 0;
}
