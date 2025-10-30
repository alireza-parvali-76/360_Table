let slider = document.querySelector('.table-leages ul')
function scrollWin(x, y) {
    slider.scrollBy(x, y);
  }

  const laligaTable = [
    
    { name: "لاس پالماس", play: 35, win: 8, draw: 8, lose: 19, GF: 40, GA: 57, GD: -17, points: 32, rank:19},
    { name: "رئال وایادولید", play: 35, win: 4, draw: 4, lose: 27, GF: 26, GA: 85, GD: -59, points: 16, rank:20},
    { name: "رئال مادرید", play: 35, win: 23, draw: 6, lose: 6, GF: 72, GA: 37, GD: 35, points: 75, rank:2},
    { name: "لگانس", play: 35, win: 7, draw: 13, lose: 15, GF: 35, GA: 53, GD: -18, points: 34, rank:18},
    { name: "اتلتیک بیلبائو", play: 35, win: 17, draw: 13, lose: 5, GF: 51, GA: 26, GD: 25, points: 64, rank:4},
    { name: "ویارئال", play: 35, win: 17, draw: 10, lose: 8, GF: 61, GA: 47, GD: 14, points: 61, rank:5},
    { name: "رئال بتیس", play: 35, win: 16, draw: 10, lose: 9, GF: 53, GA: 43, GD: 10, points: 58, rank:6},
    { name: "والنسیا", play: 35, win: 11, draw: 12, lose: 12, GF: 43, GA: 51, GD: -8, points: 45, rank:11},
    { name: "سلتاویگو", play: 35, win: 14, draw: 7, lose: 14, GF: 55, GA: 54, GD: 1, points: 49, rank:7},
    { name: "رایو وایکانو", play: 35, win: 12, draw: 11, lose: 12, GF: 37, GA: 42, GD: -5, points: 47, rank:8},
    { name: "اوساسونا", play: 35, win: 10, draw: 15, lose: 10, GF: 43, GA: 51, GD: -8, points: 45, rank:10},
    { name: "مایورکا", play: 35, win: 13, draw: 8, lose: 14, GF: 33, GA: 40, GD: -7, points: 47, rank:9},
    { name: "بارسلونا", play: 35, win: 26, draw: 4, lose: 5, GF: 95, GA: 36, GD: 59, points: 82, rank:11},
    { name: "رئال سوسیداد", play: 35, win: 12, draw: 7, lose: 16, GF: 32, GA: 41, GD: -9, points: 43, rank:12},
    { name: "خیتافه", play: 35, win: 10, draw: 9, lose: 16, GF: 31, GA: 34, GD: -3, points: 39, rank:13},
    { name: "اسپانیول", play: 35, win: 10, draw: 9, lose: 16, GF: 38, GA: 47, GD: -9, points: 39, rank:14},
    { name: "اتلتیکو مادرید", play: 35, win: 20, draw: 10, lose: 5, GF: 60, GA: 27, GD: 33, points: 70, rank:3},
    { name: "جیرونا", play: 35, win: 10, draw: 8, lose: 17, GF: 41, GA: 53, GD: -12, points: 38, rank:15},
    { name: "سویا", play: 35, win: 9, draw: 11, lose: 15, GF: 39, GA: 49, GD: -10, points: 38, rank:16},
    { name: "آلاوس", play: 35, win: 8, draw: 11, lose: 16, GF: 35, GA: 47, GD: -12, points: 35, rank:17},
  ];

const teamsBody = document.querySelector(".teams-body");

laligaTable.sort(function(a, b) {
    return b.points - a.points;
});

laligaTable.forEach(function(team, index) {
    team.rank = index + 1;
});

laligaTable.forEach(function (team) {
    var html =
        '<div class="table-line d-flex justify-content-between">' +
            '<div class="teams d-flex align-items-center">' +
                '<ul class="d-flex justify-content-between">' +
                    '<li><span>' + team.rank + ' - </span></li>'+
                    '<li><span>' + team.name + '</span></li>' +
                '</ul>' +
            '</div>' +
            '<div class="team-detail d-flex align-items-center">' +
                '<ul>' +
                    '<li><span>' + team.play + '</span></li>' +
                    '<li><span>' + team.win + '</span></li>' +
                    '<li><span>' + team.draw + '</span></li>' +
                    '<li><span>' + team.lose + '</span></li>' +
                    '<li><span>' + team.GD + '</span></li>' +
                    '<li><span>' + team.GF + ' | ' + team.GA + '</span></li>' +
                    '<li><span>' + team.points + '</span></li>' +
                '</ul>' +
            '</div>' +
        '</div>';

    teamsBody.insertAdjacentHTML("beforeend", html);
});

