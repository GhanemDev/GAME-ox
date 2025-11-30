
let title = document.querySelector('.title');
let turn = 'x';
let sqares = [];

function end(num1, num2, num3) {
    title.innerHTML = `${sqares[num1]} winner`;
    document.getElementById('item' + num1).style.background = '#000';
    document.getElementById('item' + num2).style.background = '#000';
    document.getElementById('item' + num3).style.background = '#000';

    setInterval(function () {
        title.innerHTML += '.';
    }, 1000);

    setTimeout(function () {
        location.reload();
    }, 4000);
}

function winner() {
    for (let i = 1; i < 10; i++) {
        sqares[i] = document.getElementById('item' + i).innerHTML;
    }

    if (sqares[1] == sqares[2] && sqares[2] == sqares[3] && sqares[1] != '') {
        end(1, 2, 3);
    } else if (sqares[4] == sqares[5] && sqares[5] == sqares[6] && sqares[4] != '') {
        end(4, 5, 6);
    } else if (sqares[7] == sqares[8] && sqares[8] == sqares[9] && sqares[7] != '') {
        end(7, 8, 9);
    } else if (sqares[1] == sqares[4] && sqares[4] == sqares[7] && sqares[1] != '') {
        end(1, 4, 7);
    } else if (sqares[2] == sqares[5] && sqares[5] == sqares[8] && sqares[2] != '') {
        end(2, 5, 8);
    } else if (sqares[3] == sqares[6] && sqares[6] == sqares[9] && sqares[3] != '') {
        end(3, 6, 9);
    } else if (sqares[1] == sqares[5] && sqares[5] == sqares[9] && sqares[1] != '') {
        end(1, 5, 9);
    } else if (sqares[3] == sqares[5] && sqares[5] == sqares[7] && sqares[3] != '') {
        end(3, 5, 7);
    }
}

function game(id) {
    let element = document.getElementById(id);

    if (turn === 'x' && element.innerHTML == '') {
        element.innerHTML = 'x';
        turn = 'o';
        title.innerHTML = 'o';
    } else if (turn === 'o' && element.innerHTML == '') {
        element.innerHTML = 'o';
        turn = 'x';
        title.innerHTML = 'x';
    }

    winner();
}