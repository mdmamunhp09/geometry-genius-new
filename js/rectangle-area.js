function calculateRectangleArea(){
    // get rectangle width 
    const rectangleWidthField=document.getElementById('rectangleWidth').value;
    const rectangleWidthFloat=parseFloat(rectangleWidthField);
    
    //get rectangle length
     const rectangleLengthField=document.getElementById('rectangleLength').value;
    const rectangleLengthFloat=parseFloat(rectangleLengthField);

    // calculation
    const rectangleAreaResult=rectangleWidthFloat * rectangleLengthFloat;
    
    //show the display result
    document.getElementById('rectangleArea').innerText=rectangleAreaResult;
}