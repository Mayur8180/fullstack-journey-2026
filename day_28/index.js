/*Program 1 — Break

1 से 10 तक numbers print करें, लेकिन 5 आते ही loop रोक दें।

Program 2 — Continue

1 से 10 तक numbers print करें, लेकिन 5 को skip करें।

Program 3 — Even Numbers

1 से 20 तक केवल even numbers print करें। Odd numbers skip करने के लिए continue इस्तेमाल करें।

Program 4 — Ticket Search

Ticket IDs 101 से 110 तक check करें। जब ID 106 मिले, "Ticket Found" print करके loop रोक दें।

Program 5 — Practical Combination

1 से 10 तक numbers check करें:
- 3 और 7 को skip करें।
- 9 आने पर loop रोक दें।
- बाकी numbers print करें।*/

for(let i=0;i<=10;i++){
    if(i==5){
        break;}
    console.log(i);
}

for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        continue;
    }

    console.log(i);
}

for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        continue;
    }

    console.log(i);
}

for (let i = 101; i <= 110; i++) {
    if (i === 106) {
        console.log("Ticket Found");
        break;
    }
}

for (let i = 1; i <= 10; i++) {
    if (i === 3 || i === 7) {
        continue;
    }

    if (i === 9) {
        break;
    }

    console.log(i);
}
