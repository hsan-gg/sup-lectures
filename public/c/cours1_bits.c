#include <stdio.h>

int main(void) {
    unsigned int a = 5, b = 9; /* a = 00000101, b = 00001001 */
    int x = 7;
    double y = (double)x / 2; /* conversion explicite : 3.5 et non 3 */

    printf("a&b = %u\n", a & b);   /* 1  */
    printf("a|b = %u\n", a | b);   /* 13 */
    printf("a^b = %u\n", a ^ b);   /* 12 */
    printf("b<<1 = %u\n", b << 1); /* 18 */
    printf("b>>1 = %u\n", b >> 1); /* 4  */
    printf("7/2 = %d, (double)7/2 = %.1f\n", x / 2, y);
    printf("signe de -3 : %d\n", -3 > 0 ? 1 : -1);
    return 0;
}
