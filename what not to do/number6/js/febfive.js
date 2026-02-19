let steps=0;
let maxSteps = 6;

function setup () {
    createCanvas (600, 200);

}
function draw (){
    background(220);

let sectionWidth = width / maxSteps

//sections

noStroke();
fill("#00ff00")
for (let i =0; i <steps; i++){
    // loop
    // let i = 0
    // i < steps
    // 

    rect(i * sectionWidth, 0, sectionWidth, height);

}

if (steps>= maxSteps) {
    textSize (16);
    fill(0);
    text("State: Complete", width -150, height -20);
} else {
    textSize (18);
    fill(95);
    text("State: inComplete", width -150, height -20);
}
}




function mousePressed() {
    if (steps <maxSteps){
        steps += 1;
        // steps = steps + 1
    } else {
        // do nothing

    }

}




