var clockInterval;
var timeZoneCorrection = -8;
var unitMultiplier = 1;
var lastMultiplier = 1;
var timerTime = 10;
var timerStartTime = 10;
var startToggle = true;
var elapsedTime=0;
var startTime = 0;
var sumElapsedTime = 0;
onEvent("checkbox1", "change", function( ) {
  var isChecked = getChecked("checkbox1");
  console.log(isChecked);
  if (isChecked == true) {
    playSound("pathfinder-revo-main-version-01-26-13141-(1).mp3", true);
  }
  if (isChecked==false) {
    stopSound("pathfinder-revo-main-version-01-26-13141-(1).mp3");
  }
});
var isChecked;
function finishTimer(){
  clearInterval(clockInterval);
  timerTime = timerStartTime;
  playSound("https://studio.code.org/blockly/media/example.mp3", false);
  var subjectNumber = randomNumber(1,10);
  onEvent("timerInput", "click", function( ) {
    setText("text_area1", "KEEP GOING!! KEEP GOING!!");
    var subjectNumber = randomNumber(1,10);
    console.log(subjectNumber);
    
  });
  if (subjectNumber==1) {
    setText("text_area1", "Good Job, now drink some water");
  }
  if (subjectNumber==2) {
    setText("text_area1", "Good Job, You Got This In The Bag");
  }
  if (subjectNumber==3) {
    setText("text_area1", "Nice Now Go Relax You Earned It!");
  }
  if (subjectNumber==4) {
    setText("text_area1", "I'm Sure Your Hard Work Will Pay Off!");
  }
  if (subjectNumber==5) {
    setText("text_area1", "Now Take It Easy, You Did Good");
  }
  if (subjectNumber==6) {
    setText("text_area1", "Good Job, Now Go Get A Snack");
  }
  if (subjectNumber==7){
    setText("text_area1", "Wow That Was A Really Long Time!");
  }
  if (subjectNumber==8) {
    setText("text_area1", "Amazing That Must Have Been Hard Work");
  }
  if (subjectNumber==9) {
    setText("text_area1", "Hard Work Always Pays Off!");
  }
  if (subjectNumber==10) {
    setText("text_area1", "Nothing Comes Easily You Have To Work For It");
  }
  startToggle = true;
  setText("startTimerButton", "Start");
  updateTimerLabel(timerTime);
}

function setLabelTime(time, label, correct){
  var secondsToday = Math.floor((time % 86400));
  var hours = ((secondsToday / 3600 + (correct ? timeZoneCorrection : 0))+24) % 24;
  var minutes = 60 * (hours - Math.floor(hours));
  var seconds = 60 * (minutes - Math.floor(minutes));
  if(seconds - Math.floor(seconds) > 0.95)
    seconds = Math.ceil(seconds);

  var hoursText = hours < 10 ? "0" + Math.floor(hours) : "" + Math.floor(hours);
  var minutesText = minutes < 10 ? "0" + Math.floor(minutes) : "" + Math.floor(minutes);
  var secondsText = seconds < 10 ? "0" + Math.floor(seconds) : "" + Math.floor(seconds);
  setText(label, hoursText+":"+minutesText+":"+secondsText);
}

function updateTimerLabel(){
  setLabelTime(timerTime, "timeLabel1", false);
}
console.log("unitSelection","change");

onEvent("unitSelection", "change", function(event) {
  sumElapsedTime = 0;
  var selection = getText("unitSelection");
  if(selection === "Seconds"){unitMultiplier = 1;}
  else if (selection === "Minutes"){unitMultiplier = 60;}
  else if (selection === "Hours"){unitMultiplier = 3600;}
  
  var newTime = parseInt(getText("timerInput"));
  timerTime = unitMultiplier / lastMultiplier * (isNaN(newTime) ? timerTime : newTime);
  lastMultiplier = unitMultiplier;
  timerStartTime = timerTime;
  updateTimerLabel();
});
onEvent("timerInput", "input", function(event) {
  sumElapsedTime = 0;
  var newTime = unitMultiplier * parseInt(getText("timerInput"));
  timerTime = isNaN(newTime) ? timerTime : newTime;
  timerStartTime = timerTime;
  updateTimerLabel();
});
onEvent("startTimerButton", "click", function(event) {
  if(startToggle){
    startTime = getTime();
    startToggle = false;
    setText("startTimerButton", "Stop");
    clockInterval = setInterval(function() {
      elapsedTime = getTime() - startTime;
      elapsedTime += sumElapsedTime;
      timerTime = timerStartTime - elapsedTime / 1000;
      if(timerTime <= 0){
        finishTimer();
        updateTimerLabel(0);
      }else {
        updateTimerLabel(timerTime);
      }
    }, 100);
  }
  
  
 else if(!startToggle){
    elapsedTime = getTime() - startTime;
    sumElapsedTime += elapsedTime;
    clearInterval(clockInterval);
    startToggle = true;
    setText("startTimerButton", "Start");
  }
});
onEvent("resetTimerButton", "click", function(event) {
  sumElapsedTime = 0;
  clearInterval(clockInterval);
  startToggle = true;
  setText("startTimerButton", "Start");
  var newTime = unitMultiplier * parseInt(getText("timerInput"));
  timerTime = isNaN(newTime) ? timerStartTime : newTime;
  timerStartTime = timerTime;
  updateTimerLabel();
});
