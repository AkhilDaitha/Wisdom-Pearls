let button = document.querySelector('.nav-btn');
let par = document.querySelector('.main-box');
let ticketGenerated = 'block';
let body = document.querySelector('body');
let index = 1;
let clearAll = document.querySelector('.clear-all');
let count = 1;
let addedQuotes = [];
let AcutalTickets = [];
let AcutalTicketsNumbers = [];
let refreshArr = [];
let deletedQuotes = [];

window.addEventListener("load", init);
button.addEventListener('click', function (){
    let ticket = createTicket()
    let ret = ticket.querySelector('input')

    ret.addEventListener('keydown', function (e){
        if (e.key === 'Enter'){
            if (AcutalTickets.length >= 6) {
                alert('Please delete a few Quotes to add new ones!');
                return;
            }
            addQuote(ret.value);
            ticket.style.display = 'none';
        }
    })
    let uploadbut = ticket.querySelector('.upl')
    uploadbut.addEventListener('click', function (){
        if (AcutalTickets.length >= 6) {
            alert('Please delete a few Quotes to add new ones!');
            return;
        }
        let text = ticket.querySelector('input').value;
        addQuote(text);
        ticket.style.display = 'none';
    });

    let clobut = ticket.querySelector('.close');
    clobut.addEventListener('click', function (){
        ticket.style.display = 'none';
    })
})

par.addEventListener('click', function (e){
    let cQ = e.target.closest('.quote');
    if (!cQ) return;
    let dQ = Number(cQ.classList[2]); 
    cQ.remove();
    deletedQuotes.push(dQ);  
    updateActualTickets();
});

function updateActualTickets(){
    AcutalTickets = [];
    AcutalTicketsNumbers = [];
    for (let i = 0; i < addedQuotes.length; i++){
        if (!deletedQuotes.includes(addedQuotes[i])){
            AcutalTicketsNumbers.push(addedQuotes[i]);
        }
    }
    let quoteArr = par.querySelectorAll('.quote');
    for (let i = 0; i < quoteArr.length; i++){
        let num = Number(quoteArr[i].classList[2]);
        if (AcutalTicketsNumbers.includes(num)){
            AcutalTickets.push(quoteArr[i]);
        }
    }
    refreshArr = [];
    for(let i=0;i<AcutalTickets.length;i++){
        refreshArr.push({
            id: AcutalTickets[i].classList[2], 
            h2: AcutalTickets[i].children[0].innerHTML
        });
    }
    localStorage.setItem("myQuotes", JSON.stringify(refreshArr));
}

function addQuote(text){
    let quote = document.createElement('div');
    quote.classList.add('quote');
    quote.classList.add(`quote${index}`);
    quote.classList.add(index);
    addedQuotes.push(index);
    quote.innerHTML = `<h2>${text}</h2>`;
    index++;
    par.appendChild(quote);
    updateActualTickets();
}

function createTicket(){
    let ticket = document.createElement('div');
    ticket.style.display = ticketGenerated;
    ticket.classList.add('ticket');
    ticket.innerHTML = `
        <div class="close">X</div>
        <h2>Upload Your Ticket</h2>
        <input type="text" placeholder="Enter text..." />
        <button class="upl">Upload (or) Click Enter</button>
    `;
    par.appendChild(ticket)
    return ticket;
}

function init(){
    let stored = localStorage.getItem("myQuotes")
    if (!stored) return
    refreshArr = JSON.parse(stored)
    refreshArr.forEach(function(ele){
        let quote = document.createElement('div')
        quote.classList.add('quote')
        quote.classList.add(`quote${ele.id}`)
        quote.classList.add(ele.id)
        quote.innerHTML = `<h2>${ele.h2}</h2>`
        par.appendChild(quote);
        addedQuotes.push(Number(ele.id))
    })
    updateActualTickets();
    if (addedQuotes.length > 0){
        index = Math.max(...addedQuotes) + 1;
    }
}