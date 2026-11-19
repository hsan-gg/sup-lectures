#include <stdio.h>
#include <stdlib.h>

/* ---------- Exercice 1 : inverser les nœuds d'une liste simple, en place ---------- */
typedef struct Element {
    int info;
    struct Element *suivant;
} Element;

void inverser_liste(Element **tete) {
    Element *prec = NULL, *courant = *tete;
    while (courant != NULL) {
        Element *suivant = courant->suivant; /* sauvegarde avant de rompre le lien */
        courant->suivant = prec;
        prec = courant;
        courant = suivant;
    }
    *tete = prec;
}

/* ---------- Exercice 2 : liste doublement chaînée avec tête et queue ---------- */
typedef struct DC {
    struct DC *precedent;
    int info;
    struct DC *suivant;
} DC;

static DC *cellule(int v) {
    DC *p = malloc(sizeof *p);
    if (p == NULL)
        exit(EXIT_FAILURE);
    p->info = v;
    p->precedent = p->suivant = NULL;
    return p;
}

void inserer_dans_ldc_vide(DC **tete, DC **queue, int nouveau) { *tete = *queue = cellule(nouveau); }

void inserer_en_tete_ldc(DC **tete, DC **queue, int nouveau) {
    (void)queue; /* la queue ne change pas si la liste n'est pas vide */
    DC *p = cellule(nouveau);
    p->suivant = *tete;
    (*tete)->precedent = p;
    *tete = p;
}

DC *ptv(DC *tete, int val) {
    DC *p = tete;
    while (p != NULL && p->info != val)
        p = p->suivant;
    return p;
}

void inserer_apres_val(DC **tete, DC **queue, int val, int nouveau) {
    if (*tete == NULL) {
        inserer_dans_ldc_vide(tete, queue, nouveau);
        return;
    }
    DC *pt = ptv(*tete, val);
    if (pt == NULL) {
        inserer_en_tete_ldc(tete, queue, nouveau);
        return;
    }
    DC *p = cellule(nouveau);
    p->precedent = pt;
    p->suivant = pt->suivant;
    if (pt == *queue)
        *queue = p;
    else
        pt->suivant->precedent = p;
    pt->suivant = p;
}

/* ---------- Exercice 3 : nombre de nœuds au niveau n d'un arbre binaire ---------- */
typedef struct Arbre {
    int val;
    struct Arbre *fg, *fd;
} Arbre;
static Arbre *ar(int v, Arbre *g, Arbre *d) {
    Arbre *a = malloc(sizeof *a);
    if (a == NULL)
        exit(EXIT_FAILURE);
    *a = (Arbre){v, g, d};
    return a;
}
static void liberer_arbre(Arbre *a) {
    if (a) {
        liberer_arbre(a->fg);
        liberer_arbre(a->fd);
        free(a);
    }
}
int nb_noeuds_niveau(const Arbre *a, int niveau) {
    if (a == NULL)
        return 0;
    if (niveau == 0)
        return 1;
    return nb_noeuds_niveau(a->fg, niveau - 1) + nb_noeuds_niveau(a->fd, niveau - 1);
}

/* ---------- Exercice 4 : propriétés d'une matrice d'adjacence ---------- */
#define N 4
int est_non_orientee(int m[N][N]) {
    for (int i = 0; i < N; i++) {
        if (m[i][i] != 0)
            return 0; /* pas de boucle dans un graphe simple */
        for (int j = i + 1; j < N; j++)
            if (m[i][j] != m[j][i])
                return 0; /* la matrice doit être symétrique */
    }
    return 1;
}

int main(void) {
    Element *l = NULL;
    for (int i = 4; i >= 1; i--) {
        Element *e = malloc(sizeof *e);
        if (e == NULL)
            return 1;
        e->info = i;
        e->suivant = l;
        l = e;
    }
    inverser_liste(&l);
    for (Element *e = l; e != NULL; e = e->suivant)
        printf("%d ", e->info);
    printf("\n");
    while (l != NULL) {
        Element *s = l->suivant;
        free(l);
        l = s;
    }

    DC *tete = NULL, *queue = NULL;
    inserer_apres_val(&tete, &queue, 0, 10); /* liste vide */
    inserer_apres_val(&tete, &queue, 10, 20); /* après la queue */
    inserer_apres_val(&tete, &queue, 10, 15); /* au milieu */
    inserer_apres_val(&tete, &queue, 99, 5);  /* valeur absente : en tête */
    for (DC *p = tete; p != NULL; p = p->suivant)
        printf("%d ", p->info);
    printf("| ");
    for (DC *p = queue; p != NULL; p = p->precedent)
        printf("%d ", p->info);
    printf("\n");
    while (tete != NULL) {
        DC *s = tete->suivant;
        free(tete);
        tete = s;
    }

    Arbre *a = ar(1, ar(2, ar(4, NULL, NULL), ar(5, NULL, NULL)), ar(3, NULL, ar(6, NULL, NULL)));
    printf("niveaux 0 a 3 : %d %d %d %d\n", nb_noeuds_niveau(a, 0), nb_noeuds_niveau(a, 1), nb_noeuds_niveau(a, 2), nb_noeuds_niveau(a, 3));
    liberer_arbre(a);

    int m[N][N] = {{0, 1, 1, 0}, {1, 0, 0, 1}, {1, 0, 0, 1}, {0, 1, 1, 0}};
    int deg = 0, aretes = 0;
    for (int j = 0; j < N; j++)
        deg += m[0][j];
    for (int i = 0; i < N; i++)
        for (int j = i + 1; j < N; j++)
            aretes += m[i][j];
    printf("non orientee : %d, sommets : %d, aretes : %d, degre du premier sommet : %d, 2 et 4 adjacents : %d\n", est_non_orientee(m), N, aretes, deg, m[1][3]);
    return 0;
}
