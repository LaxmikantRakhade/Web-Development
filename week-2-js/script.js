let ctr = 0;                 // counter, 0 se shuru

function callback() {
    const element = document.querySelectorAll("h3")[2];
    element.innerHTML = ctr;
    ctr = ctr + 1;    
}

// setInterval(callback, 1000);     // call the callback function every 1sec infinitly

setTimeout(callback, 1000);     // call the callback function after 1 sec only once 
callback () ;   // call the callback function only once