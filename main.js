const oblicz_btn = document.querySelector("#baton");

oblicz_btn.addEventListener("click", (e) => {
    e.preventDefault();

    const dokad = document.querySelector("#dokad").value;
    const liczba_doroslych = parseInt(document.querySelector("#dorosli").value) || 0;
    const liczba_dzieci = parseInt(document.querySelector("#dzieci").value) || 0;
    const termin = document.querySelector("#terminek").value;
    const ulga = document.querySelector("input[name='ulga']:checked")?.value;

    let cenaPodstawowa = 1000;
    let cenaDzieci = 500;
 
    let koszt = (liczba_doroslych * cenaPodstawowa) + (liczba_dzieci * cenaDzieci);

    if (ulga === "duza") {
        koszt *= 0.8;
    } else if (ulga === "mala") {
        koszt *= 0.9;
    } else if (ulga === "rehabilitacja") {
        koszt *= 0.7;
    }

    document.querySelector('#koszta').textContent = koszt + " zł";
    document.querySelector("#dzien").textContent = termin;
});