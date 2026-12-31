/* ==========================================
   MGM UNIVERSITY DIRECTORY
   Federal, State and Private Universities
========================================== */

const MGM_UNIVERSITIES = [];

function addUniversity(name, state, ownership, aliases = []) {
    MGM_UNIVERSITIES.push({
        name,
        state,
        ownership,
        aliases
    });
}

/* ==========================================
   FEDERAL UNIVERSITIES
========================================== */

addUniversity("Abubakar Tafawa Balewa University", "Bauchi", "Federal", ["ATBU"]);
addUniversity("Ahmadu Bello University", "Kaduna", "Federal", ["ABU", "ABU Zaria"]);
addUniversity("Bayero University Kano", "Kano", "Federal", ["BUK"]);
addUniversity("Federal University Birnin Kebbi", "Kebbi", "Federal", ["FUBK"]);
addUniversity("Federal University Dutse", "Jigawa", "Federal", ["FUD"]);
addUniversity("Federal University Dutsin-Ma", "Katsina", "Federal", ["FUDMA"]);
addUniversity("Federal University Gashua", "Yobe", "Federal", ["FUGASHUA"]);
addUniversity("Federal University Gusau", "Zamfara", "Federal", ["FUGUS"]);
addUniversity("Federal University Kashere", "Gombe", "Federal", ["FUKASHERE"]);
addUniversity("Federal University Lafia", "Nasarawa", "Federal", ["FULAFIA"]);
addUniversity("Federal University Lokoja", "Kogi", "Federal", ["FUL"]);
addUniversity("Federal University Ndufu-Alike Ikwo", "Ebonyi", "Federal", ["FUNAI", "AE-FUNAI"]);
addUniversity("Federal University Otuoke", "Bayelsa", "Federal", ["FUOTUOKE"]);
addUniversity("Federal University Oye-Ekiti", "Ekiti", "Federal", ["FUOYE"]);
addUniversity("Federal University of Agriculture Abeokuta", "Ogun", "Federal", ["FUNAAB"]);
addUniversity("Federal University of Agriculture Makurdi", "Benue", "Federal", ["FUAM"]);
addUniversity("Federal University of Agriculture Zuru", "Kebbi", "Federal", ["FUAZ"]);
addUniversity("Federal University of Petroleum Resources Effurun", "Delta", "Federal", ["FUPRE"]);
addUniversity("Federal University of Technology Akure", "Ondo", "Federal", ["FUTA"]);
addUniversity("Federal University of Technology Babura", "Jigawa", "Federal", ["FUTB"]);
addUniversity("Federal University of Technology Ikot Abasi", "Akwa Ibom", "Federal", ["FUTIA"]);
addUniversity("Federal University of Technology Minna", "Niger", "Federal", ["FUTMINNA"]);
addUniversity("Federal University of Technology Owerri", "Imo", "Federal", ["FUTO"]);
addUniversity("Federal University of Transportation Daura", "Katsina", "Federal", ["FUTD"]);
addUniversity("Federal University Wukari", "Taraba", "Federal", ["FUWUKARI"]);
addUniversity("Federal University of Health Sciences Azare", "Bauchi", "Federal", ["FUHSA"]);
addUniversity("Federal University of Health Sciences Ila-Orangun", "Osun", "Federal", ["FUHSI"]);
addUniversity("Federal University of Health Sciences Otukpo", "Benue", "Federal", ["FUHSO"]);
addUniversity("Federal University of Medical Sciences Ondo", "Ondo", "Federal", ["FUMS"]);
addUniversity("National Open University of Nigeria", "Abuja", "Federal", ["NOUN"]);
addUniversity("Nigerian Army University Biu", "Borno", "Federal", ["NAUB"]);
addUniversity("Nigerian Maritime University", "Delta", "Federal", ["NMU"]);
addUniversity("Nigerian Defence Academy", "Kaduna", "Federal", ["NDA"]);
addUniversity("University of Abuja", "Abuja", "Federal", ["UNIABUJA"]);
addUniversity("University of Benin", "Edo", "Federal", ["UNIBEN"]);
addUniversity("University of Calabar", "Cross River", "Federal", ["UNICAL"]);
addUniversity("University of Ibadan", "Oyo", "Federal", ["UI"]);
addUniversity("University of Ilorin", "Kwara", "Federal", ["UNILORIN"]);
addUniversity("University of Jos", "Plateau", "Federal", ["UNIJOS"]);
addUniversity("University of Lagos", "Lagos", "Federal", ["UNILAG"]);
addUniversity("University of Maiduguri", "Borno", "Federal", ["UNIMAID"]);
addUniversity("University of Nigeria Nsukka", "Enugu", "Federal", ["UNN"]);
addUniversity("University of Port Harcourt", "Rivers", "Federal", ["UNIPORT"]);
addUniversity("University of Uyo", "Akwa Ibom", "Federal", ["UNIUYO"]);
addUniversity("Usmanu Danfodiyo University Sokoto", "Sokoto", "Federal", ["UDUS", "UDUSOK"]);
addUniversity("Nnamdi Azikiwe University", "Anambra", "Federal", ["UNIZIK"]);
addUniversity("Obafemi Awolowo University", "Osun", "Federal", ["OAU", "OAU Ile-Ife"]);


/* ==========================================
   STATE UNIVERSITIES
========================================== */

addUniversity("Abia State University", "Abia", "State", ["ABSU"]);
addUniversity("Adamawa State University", "Adamawa", "State", ["ADSU"]);
addUniversity("Adekunle Ajasin University", "Ondo", "State", ["AAUA"]);
addUniversity("Akwa Ibom State University", "Akwa Ibom", "State", ["AKSU"]);
addUniversity("Ambrose Alli University", "Edo", "State", ["AAU"]);
addUniversity("Bauchi State University Gadau", "Bauchi", "State", ["BASUG"]);
addUniversity("Bayelsa Medical University", "Bayelsa", "State", ["BMU"]);
addUniversity("Benue State University", "Benue", "State", ["BSU"]);
addUniversity("Borno State University", "Borno", "State", ["BOSU"]);
addUniversity("Chukwuemeka Odumegwu Ojukwu University", "Anambra", "State", ["COOU", "ANSU"]);
addUniversity("Delta State University", "Delta", "State", ["DELSU"]);
addUniversity("Dennis Osadebay University", "Delta", "State", ["DOU"]);
addUniversity("Ebonyi State University", "Ebonyi", "State", ["EBSU"]);
addUniversity("Edo State University Uzairue", "Edo", "State", ["EDSU"]);
addUniversity("Ekiti State University", "Ekiti", "State", ["EKSU"]);
addUniversity("Enugu State University of Science and Technology", "Enugu", "State", ["ESUT"]);
addUniversity("Gombe State University", "Gombe", "State", ["GSU"]);
addUniversity("Ibrahim Badamasi Babangida University", "Niger", "State", ["IBBU", "IBBUL"]);
addUniversity("Ignatius Ajuru University of Education", "Rivers", "State", ["IAUE"]);
addUniversity("Imo State University", "Imo", "State", ["IMSU"]);
addUniversity("Kaduna State University", "Kaduna", "State", ["KASU"]);
addUniversity("Aliko Dangote University of Science and Technology", "Kano", "State", ["ADUSTECH", "KUST Wudil"]);
addUniversity("Kebbi State University of Science and Technology", "Kebbi", "State", ["KSUSTA"]);
addUniversity("Prince Abubakar Audu University", "Kogi", "State", ["PAAU", "Kogi State University", "KSU Anyigba"]);
addUniversity("Kwara State University", "Kwara", "State", ["KWASU"]);
addUniversity("Lagos State University", "Lagos", "State", ["LASU"]);
addUniversity("Lagos State University of Education", "Lagos", "State", ["LASUED"]);
addUniversity("Lagos State University of Science and Technology", "Lagos", "State", ["LASUSTECH"]);
addUniversity("Nasarawa State University Keffi", "Nasarawa", "State", ["NSUK"]);
addUniversity("Niger Delta University", "Bayelsa", "State", ["NDU"]);
addUniversity("Olabisi Onabanjo University", "Ogun", "State", ["OOU"]);
addUniversity("Olusegun Agagu University of Science and Technology", "Ondo", "State", ["OAUSTECH", "OSUSTECH"]);
addUniversity("Osun State University", "Osun", "State", ["UNIOSUN"]);
addUniversity("Plateau State University", "Plateau", "State", ["PLASU"]);
addUniversity("Rivers State University", "Rivers", "State", ["RSU"]);
addUniversity("Sokoto State University", "Sokoto", "State", ["SSU"]);
addUniversity("Sule Lamido University", "Jigawa", "State", ["SLU"]);
addUniversity("Taraba State University", "Taraba", "State", ["TASU"]);
addUniversity("Umaru Musa Yar'Adua University", "Katsina", "State", ["UMYU"]);
addUniversity("University of Africa Toru-Orua", "Bayelsa", "State", ["UAT"]);
addUniversity("University of Cross River State", "Cross River", "State", ["UNICROSS", "CRUTECH"]);
addUniversity("University of Delta", "Delta", "State", ["UNIDEL"]);
addUniversity("University of Ilesa", "Osun", "State", ["UNILESA"]);
addUniversity("Yobe State University", "Yobe", "State", ["YSU"]);
addUniversity("Zamfara State University", "Zamfara", "State", ["ZAMSUT"]);
addUniversity("Eastern Palm University", "Imo", "State", ["EPU"]);

// Tai Solarin: accept old and commonly used abbreviations.
addUniversity(
    "Tai Solarin Federal University of Education",
    "Ogun",
    "Federal",
    [
        "TASUED",
        "TESUED",
        "TASFUED",
        "Tai Solarin University of Education",
        "Tai Solarin"
    ]
);


/* ==========================================
   PRIVATE UNIVERSITIES
========================================== */

addUniversity("Adeleke University", "Osun", "Private", ["ADELEKE"]);
addUniversity("Afe Babalola University", "Ekiti", "Private", ["ABUAD"]);
addUniversity("Ajayi Crowther University", "Oyo", "Private", ["ACU"]);
addUniversity("Al-Hikmah University", "Kwara", "Private", ["AL HIKMAH"]);
addUniversity("American University of Nigeria", "Adamawa", "Private", ["AUN"]);
addUniversity("Anchor University", "Lagos", "Private", ["AUL"]);
addUniversity("Arthur Jarvis University", "Cross River", "Private", ["AJU"]);
addUniversity("Augustine University", "Lagos", "Private", ["AUI"]);
addUniversity("Babcock University", "Ogun", "Private", ["BABCOCK"]);
addUniversity("Baze University", "Abuja", "Private", ["BAZE"]);
addUniversity("Bells University of Technology", "Ogun", "Private", ["BELLS"]);
addUniversity("Benson Idahosa University", "Edo", "Private", ["BIU"]);
addUniversity("Bowen University", "Osun", "Private", ["BOWEN"]);
addUniversity("Caleb University", "Lagos", "Private", ["CALEB"]);
addUniversity("Caritas University", "Enugu", "Private", ["CARITAS"]);
addUniversity("Chrisland University", "Ogun", "Private", ["CHRISLAND"]);
addUniversity("Christopher University", "Ogun", "Private", ["CHRISTOPHER"]);
addUniversity("Clifford University", "Abia", "Private", ["CLIFFORD"]);
addUniversity("Coal City University", "Enugu", "Private", ["CCU"]);
addUniversity("Covenant University", "Ogun", "Private", ["CU"]);
addUniversity("Crawford University", "Ogun", "Private", ["CRAWFORD"]);
addUniversity("Crescent University", "Ogun", "Private", ["CRESCENT"]);
addUniversity("Dominican University", "Oyo", "Private", ["DU"]);
addUniversity("Edwin Clark University", "Delta", "Private", ["ECU"]);
addUniversity("Elizade University", "Ondo", "Private", ["EU"]);
addUniversity("Eko University of Medical and Health Sciences", "Lagos", "Private", ["EKOUNIMED"]);
addUniversity("Evangel University", "Ebonyi", "Private", ["EVANGEL"]);
addUniversity("Fountain University", "Osun", "Private", ["FOUNTAIN"]);
addUniversity("Godfrey Okoye University", "Enugu", "Private", ["GOUNI"]);
addUniversity("Gregory University", "Abia", "Private", ["GU"]);
addUniversity("Hallmark University", "Ogun", "Private", ["HALLMARK"]);
addUniversity("Hezekiah University", "Imo", "Private", ["HEZEKIAH"]);
addUniversity("Igbinedion University", "Edo", "Private", ["IUO"]);
addUniversity("Joseph Ayo Babalola University", "Osun", "Private", ["JABU"]);
addUniversity("Kings University", "Osun", "Private", ["KINGS"]);
addUniversity("KolaDaisi University", "Oyo", "Private", ["KDU"]);
addUniversity("Landmark University", "Kwara", "Private", ["LMU"]);
addUniversity("Lead City University", "Oyo", "Private", ["LCU"]);
addUniversity("Madonna University", "Anambra", "Private", ["MADONNA"]);
addUniversity("McPherson University", "Ogun", "Private", ["MCU"]);
addUniversity("Michael and Cecilia Ibru University", "Delta", "Private", ["MCIU"]);
addUniversity("Mountain Top University", "Ogun", "Private", ["MTU"]);
addUniversity("Nile University of Nigeria", "Abuja", "Private", ["NILE"]);
addUniversity("Novena University", "Delta", "Private", ["NOVENA"]);
addUniversity("Obong University", "Akwa Ibom", "Private", ["OBONG"]);
addUniversity("Oduduwa University", "Osun", "Private", ["OUI"]);
addUniversity("PAMO University of Medical Sciences", "Rivers", "Private", ["PUMS"]);
addUniversity("Pan-Atlantic University", "Lagos", "Private", ["PAU"]);
addUniversity("Paul University", "Anambra", "Private", ["PAUL"]);
addUniversity("Redeemer's University", "Osun", "Private", ["RUN"]);
addUniversity("Renaissance University", "Enugu", "Private", ["RNU"]);
addUniversity("Rhema University", "Abia", "Private", ["RHEMA"]);
addUniversity("Ritman University", "Akwa Ibom", "Private", ["RITMAN"]);
addUniversity("Salem University", "Kogi", "Private", ["SALEM"]);
addUniversity("Samuel Adegboyega University", "Edo", "Private", ["SAU"]);
addUniversity("Skyline University Nigeria", "Kano", "Private", ["SUN"]);
addUniversity("Southwestern University", "Ogun", "Private", ["SWU"]);
addUniversity("Summit University", "Kwara", "Private", ["SUMMIT"]);
addUniversity("Tansian University", "Anambra", "Private", ["TANSIAN"]);
addUniversity("Thomas Adewumi University", "Kwara", "Private", ["TAU"]);
addUniversity("Trinity University", "Lagos", "Private", ["TRINITY"]);
addUniversity("University of Mkar", "Benue", "Private", ["UNIMKAR"]);
addUniversity("Veritas University", "Abuja", "Private", ["VERITAS"]);
addUniversity("Wellspring University", "Edo", "Private", ["WELLSPRING"]);
addUniversity("Wesley University", "Ondo", "Private", ["WESLEY"]);
addUniversity("Western Delta University", "Delta", "Private", ["WDU"]);
addUniversity("Al-Istiqama University", "Kano", "Private", ["ISTIQAMA"]);
addUniversity("Maryam Abacha American University of Nigeria", "Kano", "Private", ["MAAUN"]);
addUniversity("Topfaith University", "Akwa Ibom", "Private", ["TOPFAITH"]);
addUniversity("Miva Open University", "Abuja", "Private", ["MIVA"]);
addUniversity("Ave Maria University", "Nasarawa", "Private", ["AVE MARIA"]);
addUniversity("Capital City University", "Kano", "Private", ["CCUK"]);
addUniversity("Khadija University", "Jigawa", "Private", ["KUJ"]);
addUniversity("Prime University", "Abuja", "Private", ["PRIME UNIVERSITY"]);


/* ==========================================
   SEARCH ENGINE
========================================== */

function normalizeUniversityText(value) {
    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/&/g, " and ")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
}


function searchMGMUniversities(query, limit = 10) {

    const searchText = normalizeUniversityText(query);

    if (!searchText) {
        return [];
    }

    const results = MGM_UNIVERSITIES.map(university => {

        const searchableNames = [
            university.name,
            ...university.aliases
        ].map(normalizeUniversityText);

        let score = 100;

        searchableNames.forEach(name => {

            if (name === searchText) {
                score = Math.min(score, 0);
            } else if (name.startsWith(searchText)) {
                score = Math.min(score, 1);
            } else if (name.includes(searchText)) {
                score = Math.min(score, 2);
            } else {
                const words = searchText.split(" ");

                if (words.every(word => name.includes(word))) {
                    score = Math.min(score, 3);
                }
            }

        });

        return {
            ...university,
            score
        };

    });

    return results
        .filter(university => university.score < 100)
        .sort((a, b) => {
            return a.score - b.score ||
                a.name.localeCompare(b.name);
        })
        .slice(0, limit)
        .map(({ score, ...university }) => university);

}


// Make the directory available to other MGM JavaScript files.
window.MGM_UNIVERSITIES = MGM_UNIVERSITIES;
window.searchMGMUniversities = searchMGMUniversities;

console.log("MGM University Directory loaded:", MGM_UNIVERSITIES.length);