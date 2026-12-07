// -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


import { Observable } from "rxjs"

const observable = new Observable((observer) => {
    observer.next("Hello");
    observer.next("World");
    observer.complete();
});


observable.subscribe({
    next : ((response) => {
        console.log(`Getting response :- ${response}`);
    }),
    error : ((rejection) => {
        console.log(`Getting error :- ${rejection}`);
    }),
    complete : ((completion) => {
        console.log(`Message Completed`);
    })
})
// Getting response :- Hello
// Getting response :- World
// Message Completed


// Shortcut
observable.subscribe((res) => {
    console.log(`Receiving :- ${res}`);
})
// Receiving :- Hello
// Receiving :- World


// -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------