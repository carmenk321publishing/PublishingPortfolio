function ExecuteScript(strId, triggerObject)
{
  switch (strId)
  {
      case "67WwHYRph4c":
        Script1(triggerObject);
        break;
      case "5Z3gujbcHEa":
        Script2(triggerObject);
        break;
      case "5frRCcxaQ36":
        Script3(triggerObject);
        break;
      case "6FPyCsb0iD6":
        Script4(triggerObject);
        break;
      case "6OZs728yh70":
        Script5(triggerObject);
        break;
      case "5wiNCgb2q3T":
        Script6(triggerObject);
        break;
      case "6rJ0XJlBQ7P":
        Script7(triggerObject);
        break;
      case "5sRNX2dzbO9":
        Script8(triggerObject);
        break;
      case "6GmmKkEuGza":
        Script9(triggerObject);
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
var jumpToSlide = player.jumpToSlide;
var jumpToScene = player.jumpToScene;
var jumpToNextSlide = player.jumpToNextSlide;
var jumpToPreviousSlide = player.jumpToPreviousSlide;
var replayTimeline = player.replayTimeline;
var showLayer = player.showLayer;
var hideLayer = player.hideLayer;
var pauseTimeline = player.pauseTimeline;
var resumeTimeline = player.resumeTimeline;
var seekTimeline = player.seekTimeline;
window.Script1 = function(triggerObject)
{
  const target = object('6BGpyYDVtQF');
const duration = 750;
const easing = 'ease-out';
const id = '6qte3SAujLp';
player.addForTriggers(
id,
target.animate(
[ {opacity: 1 }, 
{opacity: 0 }, 
{opacity: 1 }, 
{opacity: 0 }, 
{opacity: 1 } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function(triggerObject)
{
  const target = object('6BGpyYDVtQF');
const duration = 3000;
const easing = 'ease-out';
const id = '5l4Gyo7Savc';
const shakeAmount = 2;
player.addForTriggers(
id,
target.animate(
[ {translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function(triggerObject)
{
  const target = object('6KephgQ0snn');
const duration = 750;
const easing = 'ease-out';
const id = '6WCsy1eSSLa';
const tiltAmount = 6;
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {rotate: `-${tiltAmount}deg`, scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function(triggerObject)
{
  const target = object('6fG1c4Wp94C');
const duration = 750;
const easing = 'ease-out';
const id = '6meFJ5MUS89';
const tiltAmount = 6;
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {rotate: `-${tiltAmount}deg`, scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function(triggerObject)
{
  const target = object('6jXVBEWqpAY');
const duration = 750;
const easing = 'ease-out';
const id = '5YpQ2Pt4IFW';
const tiltAmount = 6;
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {rotate: `-${tiltAmount}deg`, scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script6 = function(triggerObject)
{
  const target = object('6KO6wRCiZQv');
const duration = 750;
const easing = 'ease-out';
const id = '5voFTrFlydl';
const tiltAmount = 6;
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {rotate: `-${tiltAmount}deg`, scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function(triggerObject)
{
  const target = object('6baHalf0yNu');
const duration = 750;
const easing = 'ease-out';
const id = '6fCBWFIS8i1';
const pulseAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script8 = function(triggerObject)
{
  const target = object('6mHq3YfLKFQ');
const duration = 750;
const easing = 'ease-out';
const id = '6iidv0BxNKc';
const pulseAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script9 = function(triggerObject)
{
  const target = object('6Scvgn8Abxl');
const duration = 750;
const easing = 'ease-out';
const id = '6i4j2FV2DEl';
const pulseAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
