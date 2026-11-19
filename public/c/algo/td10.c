#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ---------- Exercice 1 : graphe des acteurs en listes d'adjacence (structure dynamique R2) ---------- */
typedef struct Voisin {
    int num, poids; /* partenaire et nombre de films communs */
    struct Voisin *suiv;
} Voisin;

typedef struct Sommet {
    int num;
    char nom[16], sexe, nationalite[16];
    Voisin *tete;
    struct Sommet *suiv;
} Sommet;

static Sommet *ajouter_acteur(Sommet *g, int num, const char *nom, char sexe, const char *nat) {
    Sommet *s = malloc(sizeof *s);
    if (s == NULL)
        exit(EXIT_FAILURE);
    s->num = num;
    snprintf(s->nom, sizeof s->nom, "%s", nom);
    s->sexe = sexe;
    snprintf(s->nationalite, sizeof s->nationalite, "%s", nat);
    s->tete = NULL;
    s->suiv = g;
    return s;
}

Sommet *recherche(Sommet *g, int num) {
    while (g != NULL && g->num != num)
        g = g->suiv;
    return g;
}

/* Graphe non orienté : une relation est enregistrée dans les deux sens. */
static void relation(Sommet *g, int a, int b, int films) {
    Sommet *sa = recherche(g, a), *sb = recherche(g, b);
    Voisin *va = malloc(sizeof *va), *vb = malloc(sizeof *vb);
    if (va == NULL || vb == NULL)
        exit(EXIT_FAILURE);
    *va = (Voisin){b, films, sa->tete};
    sa->tete = va;
    *vb = (Voisin){a, films, sb->tete};
    sb->tete = vb;
}

void liste_actrices(Sommet *g, int num) {
    Sommet *r = recherche(g, num);
    if (r == NULL) {
        printf("Acteur inexistant\n");
        return;
    }
    for (Voisin *p = r->tete; p != NULL; p = p->suiv) {
        Sommet *l = recherche(g, p->num);
        if (l != NULL && l->sexe == 'F')
            printf("%s ", l->nom);
    }
    printf("\n");
}

int nb_films(Sommet *g, int num) {
    int nb = 0;
    Sommet *r = recherche(g, num);
    if (r != NULL)
        for (Voisin *p = r->tete; p != NULL; p = p->suiv)
            nb += p->poids; /* hypothèse de l'énoncé : un film ne réunit que deux acteurs */
    return nb;
}

/* Question 6 : acteurs ayant joué avec les deux acteurs donnés. Les deux boucles sont avancées
 * indépendamment : on ne reste pas bloqué sur un couple égal. */
void films_communs(Sommet *g, int n1, int n2) {
    Sommet *r1 = recherche(g, n1), *r2 = recherche(g, n2);
    if (r1 == NULL || r2 == NULL) {
        printf("%d et/ou %d inexistant\n", n1, n2);
        return;
    }
    for (Voisin *p1 = r1->tete; p1 != NULL; p1 = p1->suiv)
        for (Voisin *p2 = r2->tete; p2 != NULL; p2 = p2->suiv)
            if (p1->num == p2->num)
                printf("%s ", recherche(g, p1->num)->nom);
    printf("\n");
}

static void liberer_graphe(Sommet *g) {
    while (g != NULL) {
        Sommet *s = g->suiv;
        while (g->tete != NULL) {
            Voisin *v = g->tete->suiv;
            free(g->tete);
            g->tete = v;
        }
        free(g);
        g = s;
    }
}

/* ---------- Exercices 2 et 3 : algorithme de Dijkstra (matrice de poids, 0 = pas d'arc) ---------- */
#define N 6
void dijkstra(int g[N][N], int source, int dist[N], int pere[N]) {
    int fixe[N] = {0};
    for (int i = 0; i < N; i++) {
        dist[i] = INT_MAX;
        pere[i] = -1;
    }
    dist[source] = 0;
    for (int k = 0; k < N; k++) {
        int u = -1;
        for (int i = 0; i < N; i++) /* sommet non fixé de plus petite distance */
            if (!fixe[i] && dist[i] != INT_MAX && (u == -1 || dist[i] < dist[u]))
                u = i;
        if (u == -1)
            break;
        fixe[u] = 1;
        for (int v = 0; v < N; v++)
            if (g[u][v] > 0 && !fixe[v] && dist[u] + g[u][v] < dist[v]) {
                dist[v] = dist[u] + g[u][v];
                pere[v] = u;
            }
    }
}

int main(void) {
    Sommet *g = NULL;
    g = ajouter_acteur(g, 1, "A1", 'M', "TN");
    g = ajouter_acteur(g, 2, "A2", 'M', "FR");
    g = ajouter_acteur(g, 3, "A3", 'F', "TN");
    g = ajouter_acteur(g, 4, "A4", 'F', "FR");
    g = ajouter_acteur(g, 5, "A5", 'F', "FR");
    relation(g, 1, 3, 2);
    relation(g, 1, 4, 1);
    relation(g, 2, 3, 1);
    relation(g, 2, 4, 4);
    relation(g, 2, 5, 2);
    relation(g, 4, 5, 4);
    printf("actrices partenaires de A2 : ");
    liste_actrices(g, 2);
    printf("films de A1 : %d, de A2 : %d, de A4 : %d\n", nb_films(g, 1), nb_films(g, 2), nb_films(g, 4));
    printf("partenaires communs de A1 et A2 : ");
    films_communs(g, 1, 2);

    liberer_graphe(g);

    /* Graphe d'essai (non orienté) : a=0, b=1, c=2, d=3, e=4, f=5. */
    int w[N][N] = {{0}};
    int arcs[][3] = {{0, 1, 7}, {0, 2, 9}, {0, 5, 14}, {1, 2, 10}, {1, 3, 15}, {2, 3, 11}, {2, 5, 2}, {3, 4, 6}, {4, 5, 9}};
    for (int i = 0; i < 9; i++)
        w[arcs[i][0]][arcs[i][1]] = w[arcs[i][1]][arcs[i][0]] = arcs[i][2];
    int dist[N], pere[N];
    dijkstra(w, 0, dist, pere);
    for (int i = 0; i < N; i++)
        printf("dist(a,%c) = %d (pere %c)\n", 'a' + i, dist[i], pere[i] < 0 ? '-' : 'a' + pere[i]);
    return 0;
}
