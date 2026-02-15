var a=5;
for(i=1;i<=a;i++){
    for(j=1;j<=i;j++){
        process.stdout.write(j + "  ");
    }
    for(k=a-i; k>=0; k--){
        process.stdout.write("      ");
    }
    for(l=1;l<=i;l++){
        process.stdout.write(l + "  ");
    }
    console.log("\n");
}