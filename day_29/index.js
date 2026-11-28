/*Program 1 — Number Pairs

Nested loop से ये pairs print करें:
1 1
1 2
2 1
2 2

Program 2 — Rectangle Pattern

Nested loop से 4 rows और 5 columns का star pattern print करें।

Program 3 — Number Pattern
111
222
333


Program 4 — Ticket Groups

3 departments हैं और हर department में 2 tickets हैं। Nested loop से department number और ticket number print करें।

Program 5 — Multiplication Table

Nested loop से 1 से 3 तक की multiplication tables print करें। प्रत्येक table में 1 से 5 तक multiplication हो।*/

for(let i=1;i<=2;i++){
    for(let j=1;j<=2;j++){
        console.log(i, j);
    }
}


for(let i=0;i<4;i++){
    let star="";
    for(let j=0;j<5;j++){
        star=star+"*";
    }
    console.log(star);

}

for(let i=1;i<=3;i++){
    let row="";
    for(let j=1;j<=3;j++){
        row=row+i;
    }
    console.log(row);
}

for (let department = 1; department <= 3; department++) {

    for (let ticket = 1; ticket <= 2; ticket++) {

        console.log("Department:", department, "Ticket:", ticket);

    }

}

for(let i=1;i<=3;i++){
    for(let j=1;j<=5;j++){
        console.log(i*j);
    }
}
