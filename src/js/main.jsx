import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import Home from './components/Home';

const root = ReactDOM.createRoot(document.getElementById('root'))

let counter = 0;
let view = "home";

setInterval(() => {
  counter++;

  const first = counter % 10;
  const second = Math.floor(counter / 10) % 10;
  const third = Math.floor(counter / 100) % 10;
  const fourth = Math.floor(counter / 1000) % 10;
  const fifth = Math.floor(counter / 10000) % 10;

  renderApp(first, second, third, fourth, fifth);

}, 1000);

function renderApp(first, second, third, fourth, fifth) {
  root.render(
    <React.StrictMode>
      <Home
        view={view} setView={(newView) => view = newView}
        first={first} second={second} third={third} fourth={fourth} fifth={fifth}
      />
    </React.StrictMode>
  );
}

// Tiempo invertido en este proyecto 4 horas y 22 minutos