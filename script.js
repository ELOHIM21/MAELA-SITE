let totalRevenus = 0;
let totalDepenses = 0;

function mettreAJourDashboard() {

    document.getElementById("revenusTotal").innerText =
        totalRevenus + " FCFA";

    document.getElementById("depensesTotal").innerText =
        totalDepenses + " FCFA";

    document.getElementById("soldeTotal").innerText =
        (totalRevenus - totalDepenses) + " FCFA";
}

function ajouterRevenu() {

    let source =
        document.getElementById("sourceRevenu").value;

    let montant =
        Number(document.getElementById("montantRevenu").value);

    if(source === "" || montant <= 0){

        alert("Veuillez remplir tous les champs");

        return;
    }

    totalRevenus += montant;

    let li = document.createElement("li");

    li.innerText =
        source + " : " + montant + " FCFA";

    document.getElementById("listeRevenus")
        .appendChild(li);

    mettreAJourDashboard();

    document.getElementById("sourceRevenu").value = "";
    document.getElementById("montantRevenu").value = "";
}

function ajouterDepense() {

    let categorie =
        document.getElementById("categorieDepense").value;

    let montant =
        Number(document.getElementById("montantDepense").value);

    if(categorie === "" || montant <= 0){

        alert("Veuillez remplir tous les champs");

        return;
    }

    totalDepenses += montant;

    let li = document.createElement("li");

    li.innerText =
        categorie + " : " + montant + " FCFA";

    document.getElementById("listeDepenses")
        .appendChild(li);

    mettreAJourDashboard();

    document.getElementById("categorieDepense").value = "";
    document.getElementById("montantDepense").value = "";
}
document.addEventListener("DOMContentLoaded", function () {

    const ctx = document.getElementById("financeChart");

    new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Revenus", "Dépenses"],
            datasets: [{
                label: "Montant FCFA",
                data: [500000, 200000]
            }]
        },
        options: {
            responsive: true
        }
    });

});
let revenuSauvegarde =
    localStorage.getItem("revenus");

if(revenuSauvegarde){

    totalRevenus =
        JSON.parse(revenuSauvegarde);

    mettreAJourDashboard();
}

const formulaire = document.getElementById("loginForm");

if(formulaire){

    formulaire.addEventListener("submit", function(e){

        e.preventDefault();

        const nom =
        document.getElementById("nomUtilisateur").value;

        const email =
        document.getElementById("emailUtilisateur").value;

        localStorage.setItem("nomUtilisateur", nom);
        localStorage.setItem("emailUtilisateur", email);

        afficherProfil();

        alert("Connexion réussie !");
    });
}

function afficherProfil(){const nom =
    localStorage.getItem("nomUtilisateur");

    const email =
    localStorage.getItem("emailUtilisateur");

    if(nom){
        document.getElementById("profilNom").textContent = nom;
    }

    if(email){
        document.getElementById("profilEmail").textContent = email;
    }
}

afficherProfil();