
// const baseUrl = 'http://localhost:3000/api';
const lblNewTicket = document.querySelector('span');
const buttonAddTicket = document.querySelector('button');

const createNewTicket = async () => {
    try {
        const url =  'api/ticket';
        const resp = await fetch(url, {
            method: 'POST',
        });
        const newTicket = await resp.json();
        lblNewTicket.innerText = newTicket.number;
    } catch (err) {
        console.error({err});
    }
}

const getLastTicket = async () => {
    try {
        const url = 'api/ticket/last';
        const resp = await fetch(url);
        const lastTicket = await resp.json();
        lblNewTicket.innerText = lastTicket;
    } catch (err) {
        console.error({err});
    }
}

buttonAddTicket.addEventListener('click', createNewTicket );

getLastTicket();
