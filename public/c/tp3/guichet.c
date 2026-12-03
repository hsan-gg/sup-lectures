/* TP3, partie B : ouverture, service et bilan du guichet (file chainee de clients) */
#include <assert.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int numero;
    int date_arrivee;
    int duree;
} Client;

typedef Client TypeDonnee;

typedef struct Cell {
    TypeDonnee donnee;
    struct Cell *suivant;
} TypeCellule;

typedef struct {
    TypeCellule *tete;
    TypeCellule *queue;
} File;

typedef struct {
    int nb_clients;
    int date_fin;
    long attente_totale;
    int attente_max;
} Bilan;

/* ---- Fournies (cours Piles/Files) ---- */
File Initialiser(void) {
    File F;
    F.tete = NULL;
    F.queue = NULL;
    return F;
}
int EstVide(File F) { return F.tete == NULL; }
int AccederTete(File F, TypeDonnee *x) {
    if (EstVide(F)) return 1;
    *x = F.tete->donnee;
    return 0;
}
int Enfiler(File *pF, TypeDonnee x) {
    TypeCellule *q = malloc(sizeof(TypeCellule));
    if (q == NULL) return 1;
    q->donnee = x;
    q->suivant = NULL;
    if (pF->tete == NULL)
        pF->tete = pF->queue = q;
    else {
        pF->queue->suivant = q;
        pF->queue = q;
    }
    return 0;
}
int Defiler(File *pF, TypeDonnee *x) {
    TypeCellule *p;
    if (EstVide(*pF)) return 1;
    *x = pF->tete->donnee;
    p = pF->tete;
    pF->tete = pF->tete->suivant;
    free(p);
    if (pF->tete == NULL) pF->queue = NULL;
    return 0;
}

/* ---- 1. Fermer le guichet ---- */
void Vider(File *pF) {
    TypeCellule *p;
    while (pF->tete != NULL) {
        p = pF->tete;
        pF->tete = p->suivant;
        free(p);
    }
    pF->queue = NULL; /* sinon queue pointe sur une cellule liberee */
}

/* ---- 2. Ouvrir le guichet ---- */
int enfilerTous(File *pF, const Client *t, int n) {
    for (int i = 0; i < n; i++) {
        if (Enfiler(pF, t[i]) != 0) {
            Vider(pF);
            return 1;
        }
    }
    return 0;
}

/* ---- 3. Servir les clients et faire le bilan ---- */
Bilan simulerGuichet(File *pF, int afficher) {
    Bilan b = {0, 0, 0, 0};
    Client c;
    int fin_prec = 0; /* le guichet est libre a la date 0 */
    while (Defiler(pF, &c) == 0) {
        int debut = c.date_arrivee > fin_prec ? c.date_arrivee : fin_prec;
        int fin = debut + c.duree;
        int attente = debut - c.date_arrivee;
        if (afficher)
            printf("Client %d : arrivee=%d debut=%d fin=%d attente=%d\n",
                   c.numero, c.date_arrivee, debut, fin, attente);
        b.nb_clients++;
        b.attente_totale += attente;
        if (attente > b.attente_max) b.attente_max = attente;
        b.date_fin = fin;
        fin_prec = fin;
    }
    return b;
}

int main(void) {
    const Client jour[] = {{1, 0, 5}, {2, 2, 3}, {3, 4, 2}, {4, 15, 4}};
    File F = Initialiser();
    assert(enfilerTous(&F, jour, 4) == 0);
    Bilan b = simulerGuichet(&F, 1);
    printf("Bilan : %d clients, date_fin = %d, attente_totale = %ld "
           "(soit une attente moyenne de %.2f), attente_max = %d\n",
           b.nb_clients, b.date_fin, b.attente_totale,
           (double)b.attente_totale / b.nb_clients, b.attente_max);
    assert(b.nb_clients == 4 && b.date_fin == 19 && b.attente_totale == 7 && b.attente_max == 4);
    assert(EstVide(F));

    Bilan vide = simulerGuichet(&F, 1);           /* aucun client */
    assert(vide.nb_clients == 0 && vide.date_fin == 0);

    assert(enfilerTous(&F, jour, 4) == 0);        /* fermeture avec clients en attente */
    Vider(&F);
    assert(F.tete == NULL && F.queue == NULL);
    assert(Enfiler(&F, jour[0]) == 0);            /* file reutilisable le lendemain */
    Vider(&F);
    printf("Tous les tests passent.\n");
    return 0;
}
