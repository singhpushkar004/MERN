var a = 5;
for(i=1;i<=a;i++){
    let row = "";
    for(j=1;j<=a;j++){
        if(j == 1 || j == a || i == j)
        {
           row+="* ";
        }else{
            row+="  ";
        }
    }
   
    console.log(row);
    
}