function InvertedPyramid(n){
    for(var i=n-1;i>0;i--){
        var row="";
        for(var j=1;j<=2*n-i;j++ ){
            row+=" ";
        }
        for(var k=1;k<=2*i-1;k++){
            row+="x";
        }
        console.log(row);
    }
}
InvertedPyramid(5);

