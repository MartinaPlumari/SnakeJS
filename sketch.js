//grid related constants
let h = 600
let w = 600
let nCol = 40
let nRows = nCol
//sistemare in modo che la grandezza dominante sia la dimensione della cella
let celDim = w/nCol
let squareDim = celDim -3
let offset = 2


//aesthetic constants (colors defined at setup)
let thickness = 10
let bgColor
let snakeColor

/*let pointA = {x: w*7/16, y: h/2}
let pointB = {x: w*9/16, y: h/2}*/

//snake constants
let snakeX = [celDim*(nCol/2 + 1) + offset, celDim*(nCol/2) + offset, celDim*(nCol/2 - 1) + offset]
let snakeY = [celDim*(nRows/2 - 1) + offset, celDim*(nRows/2 - 1) + offset, celDim*(nRows/2 - 1) + offset]
let tail = 2
let head = 0
let dir = {x: 1, y: 0}
let snakeDrawT = 10

//objectives constants
let objectiveX = [-100]
let objectiveY = [-100]
let objectiveDrawT = 800

let time = 0 //se moltiplichi il tempo all'aggiornamento della posizione dei punti ottieni un moto uniformemente accelerato, duh

function styleButton(button)
{
  button.style('color', bgColor);
  button.style('background-color', 'white');
  button.style('width', '40px');
  button.style('height', '40px');
  button.style('margin-bottom', '10px');
  button.style('border-radius', '5px');
  button.style('border-color', bgColor)
}

function displayButtons()
{
  let upButton
  let downButton
  let leftButton
  let rightButton
  
  upButton = createButton('▲');
  // Set its ID
  upButton.id('up');
  styleButton(upButton);
  upButton.position(w/2 - 20, h + 5);
  upButton.mousePressed(function() {dir = {x: 0, y: -1}});
  
  downButton = createButton('▼');
  // Set its ID
  downButton.id('down');
  styleButton(downButton);
  downButton.position(w/2 - 20, h + 50);
  downButton.mousePressed(function() {dir = {x: 0, y: 1}})
  
  rightButton = createButton('▶');
  // Set its ID
  rightButton.id('right');
  styleButton(rightButton);
  rightButton.position(w/2 - 20 + 45, h + 25);
  rightButton.mousePressed(function() {dir = {x: 1, y: 0}})
  
  leftButton = createButton('◀');
  // Set its ID
  leftButton.id('left');
  styleButton(leftButton);
  leftButton.position(w/2 - 20 - 45, h + 25);
  leftButton.mousePressed(function() {dir = {x: -1, y: 0}})
}

function keyPressed()
{
  switch(keyCode)
    {
      case LEFT_ARROW:
        dir = {x: -1, y: 0};
        break;
      case RIGHT_ARROW:
        dir = {x: 1, y: 0};
        break;
      case UP_ARROW:
        dir = {x: 0, y: -1};
        break;
      case DOWN_ARROW:
        dir = {x: 0, y: 1};
        break;
    }
}

function setup() {
  //color init
  bgColor = color(29, 52, 41);
  snakeColor = color(98, 238, 196);
  
  createCanvas(h, w);

  displayButtons();
}

function draw() {
  background(bgColor);
  
  /*draw snake (line)
  stroke(lineColor);
  strokeWeight(thickness);
  
  pointA.x = (increment*speed + pointA.x)%w;
  //pointB.x = (increment*speed + pointB.x)%w;
  
  if(pointA.x < pointB.x)
  {
    line(pointA.x, pointA.y, pointB.x, pointB.y);
  }
  else
  {
    line(0, pointA.y, pointB.x, pointB.y);
    line(pointA.x, pointA.y, w, pointB.y);
  }
*/

  //drawDebugGrid();
  //determine position of snake squares
  if(time%snakeDrawT == 0)
  {
    snakeX[tail] = snakeX[head] + celDim*dir.x
    snakeY[tail] = snakeY[head] + celDim*dir.y
    
    tail--
    head--
    if(tail < 0) tail = snakeX.length-1
    if(head < 0) head = snakeX.length-1
  }  
  
  //draw snake (sequence of squares)
  stroke(snakeColor)
  strokeWeight(0)
  fill(snakeColor)
  for(let i = 0; i<snakeX.length; i+=1)
  {
    if(snakeX[i] > w)
      snakeX[i] = offset
    if(snakeY[i] > h)
      snakeY[i] = offset
    if(snakeX[i] < 0)
      snakeX[i] = w - celDim + offset
    if(snakeY[i] < 0)
      snakeY[i] = h - celDim + offset

    //if(i==head) fill(255, 0, 0)
    //else if(i==tail) fill(0,0,255)
    //else fill(snakeColor)
    //print("X[", i, "]:", snakeX[i], "Y[", i, "]:", snakeY[i])
    square(snakeX[i], snakeY[i], celDim - 2*offset) 

  }
  print("head:", head, "tail:", tail)
  print("\n")
  
  //questo va sistemato -> fai vettore con le posizioni per gli obiettivi e cambia solo
  //posizione ogni tot
  if(time%objectiveDrawT == 0)
  {
    let i = int(random(nCol))
    let j = int(random(nRows))
    print(i, j);
    objectiveX[0] = i*celDim + offset
    objectiveY[0] = j*celDim + offset
  }
  //fill(snakeColor)
  square(objectiveX[0], objectiveY[0], celDim-2*offset)

  if(snakeX[head] === objectiveX[0] && snakeY[head] === objectiveY[0])
  {
    objectiveX[0] = -100
    objectiveY[0] = -100
    snakeX.push(snakeX[tail] + celDim*dir.x)
    snakeY.push(snakeY[tail] + celDim*dir.y)
  }
  
  time++;
}

function drawDebugGrid()
{
  stroke(bgColor)
  strokeWeight(0)
  fill(150)
  let numsquares = 0
  for(let i=0; i<nCol; i++)
  {
    for(let j=0; j<nRows; j++)
    {
      square(i*celDim + offset, j*celDim + offset, celDim-2*offset);
      numsquares ++;
    }
  }
}