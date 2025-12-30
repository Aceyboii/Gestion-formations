export interface Formation {
    id: number;
    title: string;
    description: string;
    duration: number;
    level: 'débutant' | 'intermédiaire' | 'avancé';
    tags: string[];
    image: string;
    programmePdf: string;
}
export interface Formateur {
    id: number;
    nom: string;
    prenom : string;
    email : string;
    tel : string;
    cin : string;
    photo : string;
    cv : string;
    specialite: string[];
}
export interface session{
    id: number;
    idformation: number;
    formateur : string;
    datedebut : string;
    dateFin : string;
    nbCandidats : number;
}