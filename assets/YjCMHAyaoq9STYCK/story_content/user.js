window.InitUserScripts = function()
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
window.Script1 = function()
{
  const button = object('62Pu2KappJC');

button.addEventListener('mouseenter', () => {
  addToTimeline(
    button.animate([
      { scale: '1 1' },
      { scale: '1.5 1.5' }
    ], { duration: 300, fill: 'forwards', easing: 'ease-in-out' })
  );
});

button.addEventListener('mouseleave', () => {
  addToTimeline(
    button.animate([
      { scale: '1.5 1.5' },
      { scale: '1 1' }
    ], { duration: 300, fill: 'forwards', easing: 'ease-in-out' })
  );
});
}

};
