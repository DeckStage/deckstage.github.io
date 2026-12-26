// Progressive enhancement. The original policy, links and scroll handler remain in index.html.
(function () {
  'use strict';
  function icon(root, path) {
    var ns='http://www.w3.org/2000/svg', svg=document.createElementNS(ns,'svg'), p=document.createElementNS(ns,'path');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('class','dsicon');
    p.setAttribute('d',path);
    p.setAttribute('stroke','currentColor');
    p.setAttribute('stroke-width','1.7');
    p.setAttribute('stroke-linejoin','round');
    p.setAttribute('fill','none');
    svg.appendChild(p);
    root.insertBefore(svg,root.firstChild);
  }
  function numeral(el) {
    var node=el.firstChild, match=node && node.nodeType===3 && node.data.match(/^(\d+)\.\s/);
    if (!match) return;
    var number=document.createElement('span');
    number.className='dsnum';
    number.textContent=match[1];
    var punctuation=document.createElement('span');
    punctuation.className='dspunctuation';
    punctuation.textContent=match[0].slice(match[1].length);
    node.deleteData(0,match[0].length);
    el.insertBefore(number,node);
    el.insertBefore(punctuation,node);
  }
  icon(document.querySelector('main>h1'),'M12 2L3 6v6q0 6 9 10 9-4 9-10V6zM8 12l3 3 5-6');
  document.querySelectorAll('.card').forEach(function(box){ box.classList.add('dsbox'); });
  icon(document.querySelector('.card h3'),'M5 2h10l5 5v15H5z M14 2v6h6 M8 12h9 M8 16h9');
  var box=document.querySelector('.contents');
  box.classList.add('dstoc');
  icon(box.querySelector('h3'),'M2 5h2m4 0h14M2 12h2m4 0h14M2 19h2m4 0h14');
  document.querySelectorAll('.contents li a,main>h2[id]').forEach(numeral);
  document.getElementById('back-to-top').classList.add('dsback');
  var btn=document.createElement('button'),list=box.querySelector('ol');
  btn.type='button';
  btn.className='dstoggle';
  list.id='policy-sections';
  btn.setAttribute('aria-controls',list.id);
  function expand(open) {
    box.classList.toggle('dsclosed',!open);
    btn.setAttribute('aria-expanded',String(open));
    btn.textContent=open?'Show fewer sections  ⌃':'Show all sections  ⌄';
  }
  btn.addEventListener('click',function(){expand(box.classList.contains('dsclosed'));});
  box.appendChild(btn);
  expand(false);
})();
