const points = [
    {
        title: "Jak Karol kontrolował hrabiów i margrabiów?",
        text: "Karol Wielki wprowadził podział administracyjny na hrabstwa, których nadzorcy - hrabiowie - byli wybierani przez władcę. Wykonywali polecenia króla, sprawowali władzę sądowniczą, a w razie wojny dostarczali rekrutów. Na kresach państwa utworzono marchie zarządzane przez margrabiów bądź książąt, posiadających szczególne uprawnienia, np. do prowadzenia lokalnych wojen. Hrabstwa i marchie znajdowały się pod stałą kontrolą urzędników królewskich zwanych missi dominici. Dzielili się oni na duchownych i świeckich."
    },
    {
        title: "Czy można ich porównać do współczesnych instytucji kontrolnych?",
        text: "Tak, missi dominici można porównać do współczesnych instytucji kontrolnych (np. NIK), ponieważ pełnili funkcję „oczu i uszu” władcy w terenie.Główne powody tego porównania to:Kontrola urzędników: Sprawdzali, czy lokalni hrabiowie i margrabiowie rzetelnie wykonują swoje zadania i nie nadużywają władzy.Nadzór nad prawem: Pilnowali, aby na terenie całego państwa przestrzegano królewskich rozporządzeń (kapitularzy).Przyjmowanie skarg: Wysłuchiwali zażaleń ludności na lokalną administrację, co służyło ochronie poddanych przed samowolą urzędników.Dbałość o dochody: Kontrolowali finanse i stan majątków należących do monarchy."
    },
    {
        title: "Jak system nagradzania wojowników umacniał państwo?",
        text: "Rozległe państwo wymagało rozbudowanego systemu administracyjnego i obecności urzędników. Byli oni zależni od władcy, któremu uroczyście składali przysięgę wierności. Jako wynagrodzenie za pełnioną służbę czasowe lub dożywotnie prawo do czerpania otrzymywali beneficjum dochodów z ziemi lub z tytułu sprawowania urzędu, co odegrało kluczową rolę w ukształtowaniu się klasycznego systemu feudalnego."
    },
    {
        title: "Z jakimi wyzwaniami logistycznymi musiał zmierzyć się Karol?",
        text: "Karol Wielki musiał zmierzyć się z wieloma wyzwaniami logistycznymi związanymi z prowadzeniem wojny i zarządzaniem rozległym imperium. Organizacja armii wymagała zapewnienia wyżywienia i sprzętu dla żołnierzy oraz koni, transportu broni i zapasów, a także koordynacji działań na dużych odległościach. Trudnością było także utrzymanie porządku i komunikacji między odległymi częściami państwa, szczególnie podczas wypraw wojennych. Podboje wymagały planowania marszów tak, aby wojsko miało dostęp do żywności i innych zasobów, często korzystając z lokalnych ziem."
    },
    {
        title:"Podsumowanie",
        text:"Państwo Franków znajdowało się w Europie Zachodniej i obejmowało m.in. dzisiejszą Francję, zachodnie Niemcy, północne Włochy i Niderlandy. Karol Wielki panował w latach 768–814, w czasie których podbił m.in. państwo Longobardów(dzisiejsze północne i środkowe Włochy), ziemie Sasów(dzisiejsze północno-zachodnie Niemcy, dolina rzeki Wezery i Łaby) oraz Awarów(dzisiejsza Kotlina Panońska, głównie tereny Węgier, a także częściowo Austrii i Serbii), tworząc rozległe imperium. Tak duże państwo wymagało sprawnej administracji opartej na hrabstwach, marchiach i kontroli missi dominici oraz zmagało się z wyzwaniami logistycznymi związanymi z prowadzeniem wojen i utrzymaniem armii. Władza Karola Wielkiego zakończyła się w 814 roku wraz z jego śmiercią, po której rządy objął jego syn Ludwik Pobożny."
    }
];

const box = document.getElementById("infoBox");
const title = document.getElementById("infoTitle");
const text = document.getElementById("infoText");

function showPoint(index) {
    title.textContent = points[index].title;
    text.textContent = points[index].text;

    box.classList.remove("show");
    void box.offsetWidth; 
    box.classList.add("show");
}
