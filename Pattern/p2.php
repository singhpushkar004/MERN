<?php
$a = readline("Enter The Number : ");
$n1=0;
$n2=1;
$n3=0;
for($i=1;$i<=$a; $i++){
        
    for($k=$a-$i; $k>=0; $k--)
    {
        echo " ";
    }
    
    for($j=1;$j<=$i;$j++){
        
      if($j==1|| $j==$i || $i==$a){
          echo " $n3";
           $n3=$n1+$n2;
            $n1=$n2;
            $n2=$n3;
      }
        else{
            echo "  ";
        }
       
    }
        
    echo "\n";
}
$n3=0;
$n1=0;
$n2=1;
for($i=$a; $i>=1; $i--){
    for($k=$a-$i;$k>=0;$k--){
        echo " ";
    }
    for($j=1;$j<$i;$j++){
        echo "$n3 ";
        $n3=$n1+$n2;
        $n1=$n2;
        $n2=$n3;
    }
    echo "\n";
}
?>