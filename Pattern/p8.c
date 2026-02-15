#include<stdio.h>
int func(int a, int b){
    return a+b;
}
int main(){
int a = 10;
int b = 20;
int c = func(a,b);
printf("value of c is %d\n",c);
}