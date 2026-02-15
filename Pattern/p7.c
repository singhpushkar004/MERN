#include<stdio.h>
void func(int *a){
     *a = 20;
    printf("value of a is %d\n",a);
}
int main(){
    int a = 10;
    func(&a);
    printf("value of a is changed to %d\n",a);
    return 0;
}