
const icons=[
    '×','⅔','¾ + ⅙','⅗ × ⅔','0,75','0,01',
    'НОД','НОК','%','a : b','y = kx','±','7x = 56',
    '2⁵','aⁿ','(x + y)','3x + 2x','5x²',
    '+ или ×','(a + b)(c + d)','P + Q','x(a + b)','x = ?','(a + b)²'
];

// Адрес без ./ — старый репозиторий trenager.
// Адрес с ./ — текущий репозиторий code-y.
const base='https://tixo-n.github.io/trenager/';

const resources=[
[0,'Таблица умножения','Тренажёр','Устный счёт на время или по количеству примеров','./tablica_umnoziniya.html'],
[5,'Общий знаменатель','Тренажёр','Приведение дробей по шагам','Общий знаменатель.html'],
[5,'Сложение и вычитание обыкновенных дробей','Тренажёр','Дроби с разными знаменателями','trenazor_obikn_drobi_slogenie_vichitanie.html'],
[5,'Умножение и деление обыкновенных дробей','Тренажёр','Действия с дробями и сокращение','delenie_umnogenie_drobi.html'],
[5,'Действия с десятичными дробями','Тренажёр','Вычислительная практика','des_drobi.html'],
[5,'Плавающая запятая','Игра','Умножение и деление на 10, 100, 0,1 и 0,01','plav.zapataya.html'],
[6,'Наибольший общий делитель (НОД)','Тренажёр','НОД двух и трёх чисел','trenazher_NOD_do_300.html'],
[6,'Наименьшее общее кратное (НОК)','Тренажёр','НОК двух и трёх чисел','Треназер НОК.html'],
[6,'Проценты','Тренажёр','Пять основных типов заданий','Проценты.html'],
[6,'Пропорция','Урок и практика','Основное свойство, неизвестный член и задачи','proporcia.html'],
[6,'Прямая и обратная пропорциональность','Симулятор','Исследуй зависимости величин','proportions.html'],
[6,'Числа со знаком','Урок и практика','9 тем · интерактивная лаборатория · тренажёр','./chisla_so_znakom.html'],
[6,'Решаю уравнения','Тренажёр','3 уровня · без отрицательных чисел · Река Равно · оценка','./equations_trainer_6.html'],
[7,'Степень с натуральным показателем','Тренажёр','Вычисление степеней','stepen chisla.html'],
[7,'Свойства степеней','Тренажёр','Преобразование выражений со степенями','svoistva_stepenei (2).html'],
[7,'Раскрытие скобок','Тренажёр','Знаки перед скобками','raskrytie_skobok.html'],
[7,'Приведение подобных слагаемых','Тренажёр','Упрощение выражений','privedenie_podobnyh.html'],
[7,'Одночлен и его стандартный вид','Урок и практика','Коэффициент, степень и стандартный вид','monomial.html'],
[7,'Сложить или умножить?','Тренажёр', 'Различение действий с одночленами · 3 уровня сложности','./slozhit_ili_umnozhit.html'], 
[7,'Умножение одночленов и многочленов','Тренажёр','Пошаговое обучение, практика и проверка на оценку','./umnozhenie_mnogochlenov.html'],
[7,'Многочлены и их сумма','Тренажёр','Стандартный вид и сложение многочленов','mnogochlen-summa.html'],
[7,'Умножение одночлена на многочлен','Тренажёр','Раскрытие скобок и преобразование выражений','odnochlen_na_mnogochlen.html'],
[7,'Решаю уравнения','Тренажёр','Пошаговое решение · 6 уровней · помощник «Почему?»','./equations_trainer_v12_why.html'],
[7,'Формулы сокращённого умножения','Тренажёр','3 формулы в обе стороны · 4 уровня · лаборатория · проверка на оценку','./formuly_sokrashchennogo_umnozheniya.html']
];

let grade='all',type='all';

const $=id=>document.getElementById(id);

function resourceHref(path){
    return path.startsWith('./')
        ? path
        : base+encodeURIComponent(path);
}

function controls(id,options,current,change){
    $(id).replaceChildren();

    for(const [value,label] of options){
        const b=document.createElement('button');
        b.textContent=label;
        b.setAttribute('aria-pressed',String(value===current));

        b.onclick=()=>{
            change(value);
            render();
        };

        $(id).append(b);
    }
}

function render(){

    controls(
        'grades',
        [
            ['all','Все классы'],
            [0,'Разминка'],
            [5,'5 класс'],
            [6,'6 класс'],
            [7,'7 класс']
        ],
        grade,
        v=>grade=v
    );

    controls(
        'types',
        [
            ['all','Все ресурсы'],
            ...['Тренажёр','Урок и практика','Симулятор','Игра'].map(x=>[x,x])
        ],
        type,
        v=>type=v
    );

    const q=$('search').value
        .toLowerCase()
        .trim()
        .replaceAll('ё','е');

    const matches=resources.filter(r=>
        (grade==='all'||r[0]===grade)&&
        (type==='all'||r[2]===type)&&
        r.slice(1,4).join(' ')
            .toLowerCase()
            .replaceAll('ё','е')
            .includes(q)
    );

    $('status').textContent=
        `Найдено ресурсов: ${matches.length} из ${resources.length}`;

    $('catalog').replaceChildren();

    for(const g of [0,5,6,7]){

        const items=matches.filter(r=>r[0]===g);

        if(!items.length)continue;

        const h=document.createElement('h2');

        h.textContent=g===0
            ?'Математическая разминка'
            :g===7
                ?'7 класс · Алгебра'
                :`${g} класс`;

        const grid=document.createElement('div');
        grid.className='grid';

        for(const r of items){

            const a=document.createElement('a');
            a.className='tile';
            a.href=resourceHref(r[4]);
            a.target='_blank';
            a.rel='noopener';

            const art=document.createElement('span');
            art.className='art';
            art.setAttribute('aria-hidden','true');
            art.textContent=icons[resources.indexOf(r)];

            a.append(art);

            for(const [tag,cls,txt] of [
                ['span','tag',r[2]],
                ['h3','',r[1]],
                ['span','desc',r[3]],
                ['span','go','Открыть ↗']
            ]){
                const e=document.createElement(tag);
                e.className=cls;
                e.textContent=txt;
                a.append(e);
            }

            grid.append(a);
        }

        $('catalog').append(h,grid);
    }

    if(!matches.length){
        const p=document.createElement('p');
        p.textContent='Ничего не найдено. Попробуй изменить поиск или фильтры.';
        $('catalog').append(p);
    }
}

$('search').addEventListener('input',render);

render();
