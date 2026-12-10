const SPLASH = [
    "Now with 55% more game!",
    "The leading cause of 0 fatalities!",
    "Egg is coming in the next update.",
    "We are not responsible for the loss of time.",
    "Why is reality made from fabric? Choose something more durable next time.",
    "Did you know that this game first exsisted somewhere else? It contained over 120 different splash texts!",
    "Sorry to box in.",
    "The term 'meta' has lost all meaning, thanks Elon.",
    "If you get confused it's your fault.",
    "I didn't do it.",
    "John code",
    "99% of gamers quit on level 4!",
    "Lactose free!",
    "Stuck hitting a wall? Your not hitting it enought then.",
    "Real gamers drink water.",
    "California is the worst state in the US and you can't change my mind."
];

function hello() {
    document.getElementById("splash").innerHTML = SPLASH[Math.floor(Math.random()*SPLASH.length)];
}



hello();

console.log("script loaded!");