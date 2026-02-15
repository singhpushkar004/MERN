var a  = 5;
for(i=1;i<=a;i++){

    for(j=1;j<=a;j++){
       if(j==1 ||j==a ||i==a||i==j||i==1 || j==a-i+1){
        process.stdout.write("* ");
       }else{
        process.stdout.write("  ");
       }
    }
    console.log("\n");
    
}