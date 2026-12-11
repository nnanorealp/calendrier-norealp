// Liste des visiteurs attendus aujourd'hui (Laissez [] s'il n'y a personne)
const visiteursDuJour = [
    { nom: "Jorge FERNANDES", societe: "DSM Firmenich", hote: "Nicolas Nicolas", heure: "09h30" },
    { nom: "Rémy LECLERCQ", societe: "Fives ECL", hote: "Patrick RODRIGUES", heure: "14h00" }
];

// Liste des visiteurs programmés à l'avance (Format "JJ/MM/AAAA")
// - Pour 1 seule journée : renseignez uniquement "debut" (ou mettez la même date dans "fin")
// - Pour une période : renseignez "debut" et "fin"
const visiteursProgrammes = [
    { 
        debut: "11/12/2026", 
        fin: "11/12/2026", 
        nom: "Jorge FERNANDES", 
        societe: "DSM Firmenich", 
        hote: "Nicolas Nicolas", 
        heure: "09h30" 
    },
    { 
        debut: "11/12/2026", 
        fin: "18/12/2026", 
        nom: "Rémy LECLERCQ", 
        societe: "Fives ECL", 
        hote: "Patrick RODRIGUES", 
        heure: "14h00" 
    }
];

