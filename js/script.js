/***********************
 * Shopping Cart (débutant, version fiable)
 ***********************/

// Sélecteurs simples
var plusBtns   = document.getElementsByClassName('fa-plus-circle');
var minusBtns  = document.getElementsByClassName('fa-minus-circle');
var delBtns    = document.getElementsByClassName('fa-trash-alt');
var heartBtns  = document.getElementsByClassName('fa-heart');

var qtySpans   = document.getElementsByClassName('quantity');
var priceElems = document.getElementsByClassName('unit-price');
var totalElem  = document.getElementsByClassName('total')[0];

// Recalcule le total
function updateTotal() {
  var sum = 0;
  for (var i = 0; i < qtySpans.length; i++) {
    var q = parseInt(qtySpans[i].textContent, 10);
    if (isNaN(q)) q = 0;

    // "100 $" -> 100 (parseFloat s'arrête au $)
    var p = parseFloat(priceElems[i].textContent);
    if (isNaN(p)) p = 0;

    sum = sum + q * p;
  }
  totalElem.textContent = sum + ' $';
}

// + quantité
for (var i = 0; i < plusBtns.length; i++) {
  (function(i){
    plusBtns[i].addEventListener('click', function () {
      var q = parseInt(qtySpans[i].textContent, 10);
      if (isNaN(q)) q = 0;
      qtySpans[i].textContent = q + 1;
      updateTotal();
    });
  })(i);
}

// - quantité
for (var i = 0; i < minusBtns.length; i++) {
  (function(i){
    minusBtns[i].addEventListener('click', function () {
      var q = parseInt(qtySpans[i].textContent, 10);
      if (isNaN(q)) q = 0;
      if (q > 0) q = q - 1;
      qtySpans[i].textContent = q;
      updateTotal();
    });
  })(i);
}

// cœur (like)
for (var i = 0; i < heartBtns.length; i++) {
  (function(i){
    heartBtns[i].addEventListener('click', function () {
      if (heartBtns[i].classList.contains('text-danger')) {
        heartBtns[i].classList.remove('text-danger');
      } else {
        heartBtns[i].classList.add('text-danger');
      }
    });
  })(i);
}

// corbeille (supprimer)
// IMPORTANT : on remonte la vraie .card depuis l'icône :
// <i> (trash) -> parent DIV (icônes) -> parent .card-body (interne) -> parent .card (cible)
for (var i = 0; i < delBtns.length; i++) {
  (function(i){
    delBtns[i].addEventListener('click', function () {
      // mettre la quantité à 0 pour que le total soit correct
      qtySpans[i].textContent = '0';

      // trouver la carte à cacher (pas besoin d'utiliser cardBodies)
      var card = delBtns[i].parentElement;                 // div icônes
      if (card) card = card.parentElement;                 // .card-body (interne)
      if (card) card = card.parentElement;                 // .card (cible)
      if (card) {
        card.style.display = 'none'; // on cache (simple et sûr)
      }

      updateTotal();
    });
  })(i);
}

// init
updateTotal();
