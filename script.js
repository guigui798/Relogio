let ponteiro_segundos = document.querySelector('.circulo_pont_seg');
let ponteiro_mins = document.querySelector('.circulo_pont_min');
let ponteiro_horas = document.querySelector('.circulo_pont_hor');

function meche_ponteiros(){
    let segundos = new Date();
    let rotacao_s = segundos.getSeconds()*6;
    ponteiro_segundos.style.transform = `rotate(${rotacao_s}deg)`;
    let rotacao_m = segundos.getMinutes()*6;
    ponteiro_mins.style.transform = `rotate(${rotacao_m}deg)`;
    let rotacao_h = segundos.getHours()*30;
    ponteiro_horas.style.transform = `rotate(${rotacao_h}deg)`;

}
function arruma_horas(){
    let pai = document.querySelectorAll('.horarios_container .hora');
    let rotate = 0;
    pai.forEach((horas)=>{
        horas.style.transform=`rotate(${rotate}deg)`;
        rotate+=30;
    });
}
arruma_horas();

meche_ponteiros();
setInterval(meche_ponteiros, 1000);