var a = 5;
for(i=1;i<=a;i++){
    for(k=a-i; k>=1;k--){
        process.stdout.write(" ");
    }
    for(j=1;j<=i;j++){
        process.stdout.write("@  ");
    }
    console.log("\n");
}
for(i=1;i<=a;i++){
    for(l=1;l<=i;l++){
        process.stdout.write("* ");
    }
    for(k=a-i; k>=1;k--){
        process.stdout.write("    ");
    }
   if(i==a){
    for(j=1;j<=i;j++){  
        process.stdout.write("#  ");
    }
    }
    else{
        for(j=1;j<i;j++){
            process.stdout.write("  @");
        }
    }
    console.log("\n");
}
for(i=a;i>=1;i--){
    for(l=1;l<i;l++){
        process.stdout.write("* ");
    }
    for(k=a-i; k>=1;k--){
      
        process.stdout.write("    ");
        
    }
    for(j=1;j<i;j++){
        process.stdout.write("  @");
    }
    console.log("\n");
}