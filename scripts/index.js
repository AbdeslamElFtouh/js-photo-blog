'use strict'

// RIFERIMENTI AL DOM:
const DOM = {
    loading_message: document.querySelector('#loading-message'),
    error_message: document.querySelector('#error-message'),
    card_container: document.querySelector('.card-container'),
    form_data_el: { // oggetto contenente i riferimenti agli elementi del form 'Add Image'
        input_title: document.querySelector('#input-title'),
        input_day: document.querySelector('#input-day'),
        input_image: document.querySelector('#input-img'),
        input_form: document.querySelector('#form-data')
    }
};

// DICHIARAZIONE VARIABILI GLOBALI:
const API_URL = 'https://lanciweb.github.io/demo/api/pictures/';
const loading_msg_el = DOM.loading_message;
const error_msg_el = DOM.error_message;
const main_container_el = DOM.card_container;
const title = DOM.form_data_el.input_title;
const date = DOM.form_data_el.input_day;
const img = DOM.form_data_el.input_image;
const form = DOM.form_data_el.input_form; 

// FUNZIONI:

function render_cards(cards_data) {               // Funzione per la creazione di card DINAMICHE
    let html_cards = '';                          // Accumulatore di stringhe 
    for (let i = 0; i < cards_data.length; i++) {
        let curr_card_data = cards_data[i];
        html_cards +=
            `<div class="col-12 col-md-6 col-lg-4">
                <div class="single-card">
                    <figure>
                        <img class="card-red-pin" src="img/pin.svg" alt="red pin">
                        <img class="card-image" src="${curr_card_data.url}" alt="${curr_card_data.title}" onclick="show_big_image(this)">
                        <figcaption class="card-description">
                            <time class="card-date" datetime="${curr_card_data.date}">${curr_card_data.date}</time>
                            <h3 class="card-title">${curr_card_data.title.toUpperCase()}</h3>
                        </figcaption>
                    </figure>
                </div>
            </div>`;
    };

    if (main_container_el !== null) {
        main_container_el.innerHTML = html_cards;
    };
};

// MODALE 
function show_big_image(img) {
    document.querySelector('#big-img').src = img.src;
    document.querySelector('#big-title').textContent = img.alt;
    document.querySelector('#big-date').textContent = img.parentElement.querySelector('.card-date').textContent;
    document.querySelector('#overlay').style.display = 'flex';
}

function closeModal() {
    document.querySelector('#overlay').style.display = 'none';
}
//                                             |========|
//                                                MAIN
//                                             |========|
//--------------|                              
// Chiamata AJAX
//--------------|

// VERIFICA MESSAGGI DI CARICAMENTO E DI ERRORE (cioè che gli elementi 'loading_msg_el' e 'error_msg_el' esistano)
if (loading_msg_el !== null && error_msg_el !== null) {

    // MESSAGGIO DI CARICAMENTO (iniziale)
    loading_msg_el.textContent = 'Caricamento in corso...';

    fetch(API_URL)
        .then((response) => {
            return response.json();
        })
        .then((json_data) => {
            render_cards(json_data);
        })
        .catch((error) => {
            console.error(error);
            // MESSAGGIO DI ERRORE
            alert('Ops, qualcosa è andato storto...')
            error_msg_el.textContent = 'La preghiamo di verificare la sua connessione o di riprovare più tardi.';
        })
        .finally(() => {
            // AGGIORNA MESSAGGIO DI CARICAMENTO (svuotando la stringa quando arriva la promessa); 
            loading_msg_el.textContent = '';
        });
};


























