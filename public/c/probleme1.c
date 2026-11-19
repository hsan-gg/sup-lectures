#include <stdio.h>
#define GRAINE 1u
#define NB_OCTETS_MAX 16
#define SEUIL_ECHECS 5
int parite(unsigned int v) {
    int p = 0;
    while (v != 0) {
        p ^= (int)(v & 1u);
        v >>= 1;
    }
    return p;
}
int encoder_nibble(int d) {
    int d0 = d & 1, d1 = (d >> 1) & 1, d2 = (d >> 2) & 1, d3 = (d >> 3) & 1;
    int b3 = d0, b5 = d1, b6 = d2, b7 = d3;
    int b1 = b3 ^ b5 ^ b7;
    int b2 = b3 ^ b6 ^ b7;
    int b4 = b5 ^ b6 ^ b7;
    int mot = (b7 << 7) | (b6 << 6) | (b5 << 5) | (b4 << 4) | (b3 << 3) | (b2 << 2) | (b1 << 1);
    int b0 = parite((unsigned int)mot); /* parite totale paire */
    return mot | b0;
}
int decoder(int c) {
    int s = 0, k, corrige = 0;
    for (k = 1; k <= 7; k++)
        if ((c >> k) & 1)
            s ^= k;
    int P = parite((unsigned int)c);
    if (s == 0 && P == 0) {
        corrige = 0;
    } else if (s == 0 && P == 1) {
        c ^= 1;
        corrige = 1;
    } else if (s != 0 && P == 1) {
        c ^= (1 << s);
        corrige = 1;
    } else {
        return -1;
    }
    int donnee = ((c >> 3) & 1) | (((c >> 5) & 1) << 1) | (((c >> 6) & 1) << 2) | (((c >> 7) & 1) << 3);
    return (corrige << 4) | donnee;
}
unsigned int suivant(unsigned int x) {
    x ^= x << 13;
    x ^= x >> 17;
    x ^= x << 5;
    return x;
}
int canal(int c, unsigned int x) {
    unsigned int t = x % 10;
    int p = (int)((x >> 8) % 8);
    int q = (int)((x >> 16) % 8);
    if (t < 6)
        return c;
    if (t <= 8)
        return c ^ (1 << p);
    if (q == p)
        q = (p + 1) % 8;
    return c ^ (1 << p) ^ (1 << q);
}
int main(void) {
    int octet[NB_OCTETS_MAX];
    int n, i, nib, K;
    int echecs = 0, corriges = 0, non_degrades = 0;
    unsigned int x;
    scanf("%d", &n);
    if (n < 1 || n > NB_OCTETS_MAX) {
        printf("Erreur : nombre d'octets invalide\n");
        return 1;
    }
    for (i = 0; i < n; i++) {
        scanf("%d", &octet[i]);
        if (octet[i] < 0 || octet[i] > 255) {
            printf("Erreur : octet %d invalide\n", i + 1);
            return 2;
        }
    }
    x = GRAINE;
    for (i = 0; i < n; i++) {
        int recu = 0, perdu = 0, corrige_oct = 0;
        K = i + 1;
        for (nib = 0; nib < 2; nib++) {
            int d = (nib == 0) ? (octet[i] >> 4) : (octet[i] & 15);
            int mot = encoder_nibble(d);
            int res, valeur;
            x = suivant(x);
            mot = canal(mot, x);
            res = decoder(mot);
            if (res == -1) {
                echecs++;
                valeur = 0;
                perdu = 1;
                if (echecs >= SEUIL_ECHECS)
                    goto abandon;
            } else { /* e. */
                valeur = res & 15;
                if (res >> 4) {
                    corriges++;
                    corrige_oct = 1;
                }
            }
            recu = (recu << 4) | valeur;
        }
        printf("octet %d : %d -> %d (%s)\n", K, octet[i], recu,
               perdu ? "degrade" : corrige_oct ? "corrige"
                                               : "intact");
        if (!perdu)
            non_degrades++;
    }
    printf("Octets envoyés : %d\n", n);
    printf("Mots corriges : %d\n", corriges);
    printf("Mots perdus : %d\n", echecs);
    printf("Taux d'octets non dégrades : %f\n",
           100.0 * (double)non_degrades / (double)n);
    return 0;
abandon:
    printf("Transmission abandonnee a l'octet %d (echecs : %d)\n", K, echecs);
    return 3;
}
