if (!window.zombitron) {
  window.zombitron = {};
}

window.zombitron.zombiterface = null;

var options = {
  requestFullscreen: false,
  reloadOnDoubleClick: true,
  container: "container",
  pancarte: "pancarte"
};

var pancarte = null;
var alertBox = function (element) {
  this.elem = element;
}

alertBox.prototype = {
  show: function (msg) {
    this.elem.innerHTML = "<p>" + msg + "</p>";
  },
  remove: function () {
    this.elem.remove();
  }
}

var commonscript = importScript("commons");
commonscript.onload = function () {
  step2()
};

function step1() {
  // importing scripts and default stylesheet

  var stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.type = 'text/css';
  stylesheet.media = 'screen';
  stylesheet.href = '/zombitron/client/style.css';
  document.head.insertBefore(stylesheet, document.head.firstChild);

  // First getting two containers : "container" that will contain all the interface elements and "pancarte" that will display loading state and handle click (necessary for user action required)
  var container = document.getElementById(options.container);
  container.classList.add("zombitron-container");

  pancarte = new alertBox(document.getElementById(options.pancarte));
  if (!pancarte.elem) {
    pancarte.elem = document.createElement('div');
    pancarte.elem.classList.add("zombitron-pancarte");
    container.appendChild(pancarte.elem);
  }
  pancarte.show('Loading');
}

function step2() {
  if (checkES6()) { // ES6 ok
    var es6Script = importScript("zombiterfaceES6");
    es6Script.onload = function() {
      step3();
    }
  } else {
    window.zombitron.zombiterfaceclass = window.zombitron.zombiterface5;
    step3();
  }
}

function step3() {
  pancarte.show('Start');
  pancarte.elem.addEventListener('click', step4, { once: true, passive: false });
}

function importScript(scriptname) {
  var script = document.createElement('script');
  script.type = 'text/javascript';
  script.src = '/zombitron/client/' + scriptname + '.js';
  document.head.appendChild(script);
  return script;
}

function step4(event) {
  event.preventDefault;
  // if (document.fullscreenEnabled && options.requestFullscreen) {
    //   container.requestFullscreen();
    // }
    pancarte.show('...');
    window.zombitron.zombiterface = new window.zombitron.zombiterfaceclass(container);
  var evt = new CustomEvent('zombiterfaceready', {});
  window.dispatchEvent(evt);
  pancarte.remove();
}

function checkES6() {
  'use strict';
  if (typeof Symbol == 'undefined') return false;
  try {
    eval('class Foo {}');
    eval('async function Foo(){}');
    eval('var bar = (x) => x+1');
  } catch (e) { return false; }
  return true;
}

step1();

//  ailleurs 
// var tapedTwice = false;

// function tapHandler(event) {
//   if (event.target.id == 'container') {
//     if (!tapedTwice) {
//       tapedTwice = true;
//       setTimeout(function () { tapedTwice = false; }, 300);
//       return false;
//     }
//     event.preventDefault();
//     //action on double tap goes below
//     window.location.reload()
//   }
// }

// function start() {
//   if (options.reloadOnDoubleClick) { // in zombiterface
//     container.addEventListener("touchstart", tapHandler);
//   }
// }
