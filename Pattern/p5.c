#include <stdio.h>
int main() {
    int n, i, j;
    printf("Enter size of N: ");
    scanf("%d", &n);

    for (i = 1; i <= n; i++) {
        for (j = 1; j <= n; j++) {
            if (j == 1 || j == n || i == j)
                printf("* ");
            else
                printf("  "); // spaces
        }
        printf("\n");
    }
    return 0;
}
