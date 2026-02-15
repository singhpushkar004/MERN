var a = 5;
for(i=1; i<=a;i++){
    for(j=1;j<=i;j++){
        process.stdout.write(j + "  ");
    }
    console.log("\n");
}
for(i=a;i>=1;i--){
    for(j=1;j<i;j++){
        process.stdout.write(j+ "  ");
    }
    console.log("\n");
}