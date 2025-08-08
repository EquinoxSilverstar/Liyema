
const p = document.querySelector('p');
const input = document.querySelector('input');




function animate() {
  // animation code here
  requestAnimationFrame(animate);
}
animate();

// using AnimeJS
anime({
  targets: '#h1',
  translateX: 100,
  duration: 2000
});

const h1 = document.getElementById('h1');

const animation = h1.animate(
  [
    { transform: 'translateX(0)' },
    { transform: 'translateX(100px)' }
  ],
  {
    duration: 2000,
    fill: 'forwards'
  }
);