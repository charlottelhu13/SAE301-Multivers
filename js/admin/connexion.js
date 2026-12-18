/* Page de connexion de l'espace admin (A1) : POST /api/admin/connexion, puis la page se recharge en back-office. */
import { api } from './api.js';

const form = document.getElementById('form-connexion');
const message = document.getElementById('message');
const bouton = form.querySelector('[type="submit"]');
const mdp = form.elements.namedItem('mot_de_passe');
const voir = form.querySelector('.voir');

voir.addEventListener('click', () => {
  const visible = mdp.type === 'password';
  mdp.type = visible ? 'text' : 'password';
  voir.textContent = visible ? 'Masquer' : 'Afficher';
  voir.setAttribute('aria-pressed', String(visible));
});

form.addEventListener('submit', async e => {
  e.preventDefault();
  const identifiant = form.elements.namedItem('identifiant').value.trim();
  if (identifiant === '' || mdp.value === '') {
    message.textContent = 'Indique ton identifiant et ton mot de passe.';
    (identifiant === '' ? form.elements.namedItem('identifiant') : mdp).focus();
    return;
  }
  bouton.disabled = true;
  bouton.textContent = 'Connexion…';
  message.textContent = '';
  try {
    await api('POST', '/admin/connexion', { identifiant, mot_de_passe: mdp.value });
    location.reload();
  } catch (erreur) {
    message.textContent = erreur.message;
    mdp.select();
    bouton.disabled = false;
    bouton.textContent = 'Se connecter';
  }
});

try {
  if (JSON.parse(localStorage.getItem('multivers-hall') ?? 'null')?.contraste) document.body.classList.add('contraste');
} catch { /* stockage indisponible */ }
