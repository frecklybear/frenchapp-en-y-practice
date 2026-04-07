import { useState, useEffect, useRef } from "react";
import PracticeShell from "../components/PracticeShell";
import ProgressHeader from "../components/ProgressHeader";
import QuestionCard from "../components/QuestionCard";
import FeedbackCard from "../components/FeedbackCard";

const LEVELS = ["A1-A2", "B1", "B2"];
const POLARITY = ["positif", "négatif"];

// ═══════════════════════════════════════════
// MODE 1: RESPOND — answer questions with en/y
// ═══════════════════════════════════════════
const RESPOND_BANK = {
  "A1-A2": [
    { prompt: "Tu viens de Lyon souvent ?", concept: "en = de + lieu", correctPos: "Oui, j'en viens souvent.", correctNeg: "Non, je n'en viens pas souvent.", promptEn: "Do you come from Lyon often?", posEn: "Yes, I come from there often.", negEn: "No, I don't come from there often." },
    { prompt: "Tu manges du fromage ?", concept: "en = partitif", correctPos: "Oui, j'en mange.", correctNeg: "Non, je n'en mange pas.", promptEn: "Do you eat cheese?", posEn: "Yes, I eat some.", negEn: "No, I don't eat any." },
    { prompt: "Tu as des frères ?", concept: "en = quantité", correctPos: "Oui, j'en ai.", correctNeg: "Non, je n'en ai pas.", promptEn: "Do you have brothers?", posEn: "Yes, I have some.", negEn: "No, I don't have any." },
    { prompt: "Tu veux du café ?", concept: "en = partitif", correctPos: "Oui, j'en veux.", correctNeg: "Non, je n'en veux pas.", promptEn: "Do you want some coffee?", posEn: "Yes, I want some.", negEn: "No, I don't want any." },
    { prompt: "Tu vas au bureau demain ?", concept: "y = à + lieu", correctPos: "Oui, j'y vais demain.", correctNeg: "Non, je n'y vais pas demain.", promptEn: "Are you going to the office tomorrow?", posEn: "Yes, I'm going there tomorrow.", negEn: "No, I'm not going there tomorrow." },
    { prompt: "Tu habites à Marseille ?", concept: "y = à + lieu", correctPos: "Oui, j'y habite.", correctNeg: "Non, je n'y habite pas.", promptEn: "Do you live in Marseille?", posEn: "Yes, I live there.", negEn: "No, I don't live there." },
    { prompt: "Tu vas à la salle de sport ?", concept: "y = à + lieu", correctPos: "Oui, j'y vais.", correctNeg: "Non, je n'y vais pas.", promptEn: "Are you going to the gym?", posEn: "Yes, I'm going there.", negEn: "No, I'm not going there." },
    { prompt: "Tu bois de l'eau ?", concept: "en = partitif", correctPos: "Oui, j'en bois.", correctNeg: "Non, je n'en bois pas.", promptEn: "Do you drink water?", posEn: "Yes, I drink some.", negEn: "No, I don't drink any." },
    { prompt: "Tu retournes en Italie ?", concept: "y = en + lieu", correctPos: "Oui, j'y retourne.", correctNeg: "Non, je n'y retourne pas.", promptEn: "Are you going back to Italy?", posEn: "Yes, I'm going back there.", negEn: "No, I'm not going back there." },
    { prompt: "Tu achètes des légumes ?", concept: "en = des + nom", correctPos: "Oui, j'en achète.", correctNeg: "Non, je n'en achète pas.", promptEn: "Do you buy vegetables?", posEn: "Yes, I buy some.", negEn: "No, I don't buy any." },
    { prompt: "Tu reviens de la plage ?", concept: "en = de + lieu", correctPos: "Oui, j'en reviens.", correctNeg: "Non, je n'en reviens pas.", promptEn: "Are you coming back from the beach?", posEn: "Yes, I'm coming back from there.", negEn: "No, I'm not coming back from there." },
    { prompt: "Tu restes à la maison ?", concept: "y = à + lieu", correctPos: "Oui, j'y reste.", correctNeg: "Non, je n'y reste pas.", promptEn: "Are you staying home?", posEn: "Yes, I'm staying there.", negEn: "No, I'm not staying there." },
    { prompt: "Tu iras à la banque demain ?", concept: "y = à + lieu (futur)", correctPos: "Oui, j'irai.", correctNeg: "Non, je n'irai pas.", promptEn: "Will you go to the bank tomorrow?", posEn: "Yes, I'll go there.", negEn: "No, I won't go there." },
    { prompt: "Tu prendras du dessert ?", concept: "en = partitif (futur)", correctPos: "Oui, j'en prendrai.", correctNeg: "Non, je n'en prendrai pas.", promptEn: "Will you have dessert?", posEn: "Yes, I'll have some.", negEn: "No, I won't have any." },
    { prompt: "Tu es allé au cinéma hier ?", concept: "y = à + lieu (passé composé)", correctPos: "Oui, j'y suis allé.", correctNeg: "Non, je n'y suis pas allé.", promptEn: "Did you go to the cinema yesterday?", posEn: "Yes, I went there.", negEn: "No, I didn't go there." },
    { prompt: "Tu as mangé des pâtes ?", concept: "en = partitif (passé composé)", correctPos: "Oui, j'en ai mangé.", correctNeg: "Non, je n'en ai pas mangé.", promptEn: "Did you eat pasta?", posEn: "Yes, I ate some.", negEn: "No, I didn't eat any." },
  ],
  "B1": [
    { prompt: "Tu as besoin de vacances ?", concept: "en = avoir besoin de", correctPos: "Oui, j'en ai besoin.", correctNeg: "Non, je n'en ai pas besoin.", promptEn: "Do you need a vacation?", posEn: "Yes, I need some.", negEn: "No, I don't need any." },
    { prompt: "Tu penses à ton examen ?", concept: "y = penser à", correctPos: "Oui, j'y pense.", correctNeg: "Non, je n'y pense pas.", promptEn: "Are you thinking about your exam?", posEn: "Yes, I'm thinking about it.", negEn: "No, I'm not thinking about it." },
    { prompt: "Tu t'intéresses à la politique ?", concept: "y = s'intéresser à", correctPos: "Oui, je m'y intéresse.", correctNeg: "Non, je ne m'y intéresse pas.", promptEn: "Are you interested in politics?", posEn: "Yes, I'm interested in it.", negEn: "No, I'm not interested in it." },
    { prompt: "Tu te souviens de cette chanson ?", concept: "en = se souvenir de", correctPos: "Oui, je m'en souviens.", correctNeg: "Non, je ne m'en souviens pas.", promptEn: "Do you remember this song?", posEn: "Yes, I remember it.", negEn: "No, I don't remember it." },
    { prompt: "Tu connais beaucoup de restaurants ici ?", concept: "en = beaucoup de + nom", correctPos: "Oui, j'en connais beaucoup.", correctNeg: "Non, je n'en connais pas beaucoup.", promptEn: "Do you know many restaurants here?", posEn: "Yes, I know many of them.", negEn: "No, I don't know many of them." },
    { prompt: "Tu as réfléchi à ma proposition ?", concept: "y = réfléchir à", correctPos: "Oui, j'y ai réfléchi.", correctNeg: "Non, je n'y ai pas réfléchi.", promptEn: "Did you think about my proposal?", posEn: "Yes, I thought about it.", negEn: "No, I didn't think about it." },
    { prompt: "Tu as envie de voyager ?", concept: "en = avoir envie de", correctPos: "Oui, j'en ai envie.", correctNeg: "Non, je n'en ai pas envie.", promptEn: "Do you feel like traveling?", posEn: "Yes, I feel like it.", negEn: "No, I don't feel like it." },
    { prompt: "Tu participes à la réunion ?", concept: "y = participer à", correctPos: "Oui, j'y participe.", correctNeg: "Non, je n'y participe pas.", promptEn: "Are you participating in the meeting?", posEn: "Yes, I'm participating in it.", negEn: "No, I'm not participating in it." },
    { prompt: "Il reste du pain ?", concept: "en = partitif + il reste", correctPos: "Oui, il en reste.", correctNeg: "Non, il n'en reste pas.", promptEn: "Is there any bread left?", posEn: "Yes, there's some left.", negEn: "No, there's none left." },
    { prompt: "Tu vas t'occuper de la commande ?", concept: "en = s'occuper de", correctPos: "Oui, je vais m'en occuper.", correctNeg: "Non, je ne vais pas m'en occuper.", promptEn: "Are you going to take care of the order?", posEn: "Yes, I'm going to take care of it.", negEn: "No, I'm not going to take care of it." },
    { prompt: "Tu allais souvent à la bibliothèque quand tu étais jeune ?", concept: "y = à + lieu (imparfait)", correctPos: "Oui, j'y allais souvent.", correctNeg: "Non, je n'y allais pas souvent.", promptEn: "Did you often go to the library when you were young?", posEn: "Yes, I often went there.", negEn: "No, I didn't often go there." },
    { prompt: "Tu mangeais du poisson avant ?", concept: "en = partitif (imparfait)", correctPos: "Oui, j'en mangeais.", correctNeg: "Non, je n'en mangeais pas.", promptEn: "Did you used to eat fish?", posEn: "Yes, I used to eat some.", negEn: "No, I didn't used to eat any." },
    { prompt: "Tu irais à Tokyo si tu pouvais ?", concept: "y = à + lieu (conditionnel)", correctPos: "Oui, j'irais.", correctNeg: "Non, je n'irais pas.", promptEn: "Would you go to Tokyo if you could?", posEn: "Yes, I would go there.", negEn: "No, I wouldn't go there." },
    { prompt: "Tu prendrais de la soupe ?", concept: "en = partitif (conditionnel)", correctPos: "Oui, j'en prendrais.", correctNeg: "Non, je n'en prendrais pas.", promptEn: "Would you have some soup?", posEn: "Yes, I would have some.", negEn: "No, I wouldn't have any." },
    { prompt: "Tu as parlé de ton projet au patron ?", concept: "en + lui (double pronom)", correctPos: "Oui, je lui en ai parlé.", correctNeg: "Non, je ne lui en ai pas parlé.", promptEn: "Did you talk to the boss about your project?", posEn: "Yes, I talked to him about it.", negEn: "No, I didn't talk to him about it." },
  ],
  "B2": [
    { prompt: "Tu as déjà goûté à la cuisine coréenne ?", concept: "y = goûter à", correctPos: "Oui, j'y ai déjà goûté.", correctNeg: "Non, je n'y ai jamais goûté.", promptEn: "Have you already tried Korean food?", posEn: "Yes, I've already tried it.", negEn: "No, I've never tried it." },
    { prompt: "Elle s'est habituée à la vie parisienne ?", concept: "y = s'habituer à", correctPos: "Oui, elle s'y est habituée.", correctNeg: "Non, elle ne s'y est pas habituée.", promptEn: "Did she get used to Parisian life?", posEn: "Yes, she got used to it.", negEn: "No, she didn't get used to it." },
    { prompt: "Vous vous êtes occupé de la commande ?", concept: "en = s'occuper de", correctPos: "Oui, nous nous en sommes occupés.", correctNeg: "Non, nous ne nous en sommes pas occupés.", promptEn: "Did you take care of the order?", posEn: "Yes, we took care of it.", negEn: "No, we didn't take care of it." },
    { prompt: "Tu pourrais me parler de ton expérience à Singapour ?", concept: "en + double pronom + conditionnel", correctPos: "Oui, je pourrais t'en parler.", correctNeg: "Non, je ne pourrais pas t'en parler.", promptEn: "Could you tell me about your experience in Singapore?", posEn: "Yes, I could tell you about it.", negEn: "No, I couldn't tell you about it." },
    { prompt: "Il faut que tu penses à renouveler ton visa.", concept: "y + subjonctif", correctPos: "Oui, il faut que j'y pense.", correctNeg: "Non, il ne faut pas que j'y pense.", promptEn: "You need to think about renewing your visa.", posEn: "Yes, I need to think about it.", negEn: "No, I don't need to think about it." },
    { prompt: "Tu ne veux pas te débarrasser de ces vieilles affaires ?", concept: "en = se débarrasser de", correctPos: "Oui, je veux m'en débarrasser.", correctNeg: "Non, je ne veux pas m'en débarrasser.", promptEn: "Don't you want to get rid of these old things?", posEn: "Yes, I want to get rid of them.", negEn: "No, I don't want to get rid of them." },
    { prompt: "Les enfants se sont plaints de la nourriture ?", concept: "en = se plaindre de", correctPos: "Oui, ils s'en sont plaints.", correctNeg: "Non, ils ne s'en sont pas plaints.", promptEn: "Did the kids complain about the food?", posEn: "Yes, they complained about it.", negEn: "No, they didn't complain about it." },
    { prompt: "Tu tiens vraiment à ce poste ?", concept: "y = tenir à", correctPos: "Oui, j'y tiens vraiment.", correctNeg: "Non, je n'y tiens pas vraiment.", promptEn: "Do you really care about this position?", posEn: "Yes, I really care about it.", negEn: "No, I don't really care about it." },
    { prompt: "Elle s'attend à une promotion ?", concept: "y = s'attendre à", correctPos: "Oui, elle s'y attend.", correctNeg: "Non, elle ne s'y attend pas.", promptEn: "Is she expecting a promotion?", posEn: "Yes, she's expecting it.", negEn: "No, she's not expecting it." },
    { prompt: "Tu aurais dû te méfier de cette offre.", concept: "en = se méfier de", correctPos: "Oui, j'aurais dû m'en méfier.", correctNeg: "Non, je n'aurais pas dû m'en méfier.", promptEn: "You should have been wary of this offer.", posEn: "Yes, I should have been wary of it.", negEn: "No, I shouldn't have been wary of it." },
    { prompt: "Ils se sont rendu compte de l'erreur ?", concept: "en = se rendre compte de", correctPos: "Oui, ils s'en sont rendu compte.", correctNeg: "Non, ils ne s'en sont pas rendu compte.", promptEn: "Did they realize the mistake?", posEn: "Yes, they realized it.", negEn: "No, they didn't realize it." },
    { prompt: "Tu te seras occupé de la réservation avant vendredi ?", concept: "en + futur antérieur", correctPos: "Oui, je m'en serai occupé.", correctNeg: "Non, je ne m'en serai pas occupé.", promptEn: "Will you have taken care of the reservation by Friday?", posEn: "Yes, I will have taken care of it.", negEn: "No, I won't have taken care of it." },
    { prompt: "Tu t'étais déjà intéressé à ce sujet avant ?", concept: "y + plus-que-parfait", correctPos: "Oui, je m'y étais déjà intéressé.", correctNeg: "Non, je ne m'y étais pas intéressé.", promptEn: "Had you already been interested in this topic before?", posEn: "Yes, I had already been interested in it.", negEn: "No, I hadn't been interested in it." },
    { prompt: "Il fallait qu'elle se souvienne de cette règle ?", concept: "en + subjonctif", correctPos: "Oui, il fallait qu'elle s'en souvienne.", correctNeg: "Non, il ne fallait pas qu'elle s'en souvienne.", promptEn: "Did she need to remember this rule?", posEn: "Yes, she needed to remember it.", negEn: "No, she didn't need to remember it." },
  ],
};

// ═══════════════════════════════════════════
// MODE 2: FILL — given sentence with en/y, provide what it replaces
// ═══════════════════════════════════════════
const FILL_BANK = {
  "A1-A2": [
    { sentence: "___, j'en ai besoin.", sentenceEn: "___, I need it / some.", pronoun: "en", verb: "avoir besoin de", examples: ["Du temps", "D'aide", "De repos", "D'argent"] },
    { sentence: "___, j'y vais demain.", sentenceEn: "___, I'm going there tomorrow.", pronoun: "y", verb: "aller à", examples: ["Au bureau", "À la banque", "À Paris", "Au supermarché"] },
    { sentence: "___, j'en mange tous les jours.", sentenceEn: "___, I eat some every day.", pronoun: "en", verb: "manger + partitif", examples: ["Du pain", "Du riz", "Des fruits", "Du fromage"] },
    { sentence: "___, j'y habite depuis deux ans.", sentenceEn: "___, I've lived there for two years.", pronoun: "y", verb: "habiter à", examples: ["À Paris", "À Lyon", "En France", "À Marseille"] },
    { sentence: "___, j'en bois le matin.", sentenceEn: "___, I drink some in the morning.", pronoun: "en", verb: "boire + partitif", examples: ["Du café", "Du thé", "Du jus d'orange", "De l'eau"] },
    { sentence: "___, j'y retourne cet été.", sentenceEn: "___, I'm going back there this summer.", pronoun: "y", verb: "retourner à/en", examples: ["En Italie", "Au Japon", "À Singapour", "En Espagne"] },
    { sentence: "___, j'en veux bien.", sentenceEn: "___, I'd like some.", pronoun: "en", verb: "vouloir + partitif", examples: ["Du gâteau", "De la soupe", "Du vin", "Des frites"] },
    { sentence: "___, j'y reste ce soir.", sentenceEn: "___, I'm staying there tonight.", pronoun: "y", verb: "rester à", examples: ["À la maison", "Au bureau", "À l'hôtel", "Chez moi"] },
    { sentence: "___, j'en achète chaque semaine.", sentenceEn: "___, I buy some every week.", pronoun: "en", verb: "acheter + partitif", examples: ["Des légumes", "Du pain", "Des fleurs", "Du chocolat"] },
    { sentence: "___, j'y suis allé hier.", sentenceEn: "___, I went there yesterday.", pronoun: "y", verb: "aller à (passé composé)", examples: ["Au cinéma", "À la poste", "Au marché", "À la pharmacie"] },
  ],
  "B1": [
    { sentence: "___, je m'en souviens.", sentenceEn: "___, I remember it.", pronoun: "en", verb: "se souvenir de", examples: ["De cette soirée", "De son nom", "De ce film", "De notre conversation"] },
    { sentence: "___, je m'en occupe.", sentenceEn: "___, I'm taking care of it.", pronoun: "en", verb: "s'occuper de", examples: ["De la réservation", "Du dossier", "De la commande", "Des enfants"] },
    { sentence: "___, je m'en excuse.", sentenceEn: "___, I apologize for it.", pronoun: "en", verb: "s'excuser de", examples: ["De mon retard", "De cette erreur", "De mon absence", "De ce malentendu"] },
    { sentence: "___, j'y pense souvent.", sentenceEn: "___, I think about it often.", pronoun: "y", verb: "penser à", examples: ["À mon avenir", "À ce projet", "À mes vacances", "À cette idée"] },
    { sentence: "___, je m'y intéresse beaucoup.", sentenceEn: "___, I'm very interested in it.", pronoun: "y", verb: "s'intéresser à", examples: ["À la politique", "À l'art", "À la cuisine", "À l'intelligence artificielle"] },
    { sentence: "___, j'en ai envie.", sentenceEn: "___, I feel like it.", pronoun: "en", verb: "avoir envie de", examples: ["De voyager", "De dormir", "D'un café", "De changer de travail"] },
    { sentence: "___, j'y ai réfléchi.", sentenceEn: "___, I thought about it.", pronoun: "y", verb: "réfléchir à", examples: ["À ta proposition", "À cette offre", "À notre plan", "À ce problème"] },
    { sentence: "___, j'en ai marre.", sentenceEn: "___, I'm fed up with it.", pronoun: "en", verb: "en avoir marre de", examples: ["De ce travail", "De la pluie", "D'attendre", "De cette situation"] },
    { sentence: "___, je m'y suis habitué.", sentenceEn: "___, I got used to it.", pronoun: "y", verb: "s'habituer à", examples: ["À la vie parisienne", "Au froid", "Au décalage horaire", "À ce rythme"] },
    { sentence: "___, j'en ai parlé au patron.", sentenceEn: "___, I talked to the boss about it.", pronoun: "en", verb: "parler de", examples: ["De mon projet", "De cette idée", "Du budget", "De ma promotion"] },
  ],
  "B2": [
    { sentence: "___, je m'en méfie.", sentenceEn: "___, I'm wary of it.", pronoun: "en", verb: "se méfier de", examples: ["De cette offre", "De ses promesses", "De ce type", "Des apparences"] },
    { sentence: "___, ils s'en sont rendu compte trop tard.", sentenceEn: "___, they realized it too late.", pronoun: "en", verb: "se rendre compte de", examples: ["De l'erreur", "Du problème", "De la fraude", "De son absence"] },
    { sentence: "___, elle s'y attend depuis longtemps.", sentenceEn: "___, she's been expecting it for a long time.", pronoun: "y", verb: "s'attendre à", examples: ["À une promotion", "À un refus", "À ce changement", "À des difficultés"] },
    { sentence: "___, j'y tiens énormément.", sentenceEn: "___, I care deeply about it.", pronoun: "y", verb: "tenir à", examples: ["À ce poste", "À cette montre", "À notre amitié", "À ma liberté"] },
    { sentence: "___, il faut que je m'en débarrasse.", sentenceEn: "___, I need to get rid of it.", pronoun: "en", verb: "se débarrasser de", examples: ["De ces vieilles affaires", "De cette habitude", "De ce meuble", "De ces documents"] },
    { sentence: "___, je ne m'y attendais pas.", sentenceEn: "___, I wasn't expecting it.", pronoun: "y", verb: "s'attendre à", examples: ["À cette réaction", "À ce résultat", "À son départ", "À une telle réponse"] },
    { sentence: "___, ils s'en sont plaints.", sentenceEn: "___, they complained about it.", pronoun: "en", verb: "se plaindre de", examples: ["De la nourriture", "Du bruit", "Du service", "Des conditions de travail"] },
    { sentence: "___, je m'y étais préparé.", sentenceEn: "___, I had prepared for it.", pronoun: "y", verb: "se préparer à", examples: ["À cet examen", "À cette réunion", "Au pire", "À un long voyage"] },
    { sentence: "___, on ne s'en lasse jamais.", sentenceEn: "___, you never get tired of it.", pronoun: "en", verb: "se lasser de", examples: ["De cette musique", "De ce paysage", "De ses histoires", "De la bonne cuisine"] },
    { sentence: "___, je ne m'y oppose pas.", sentenceEn: "___, I'm not opposed to it.", pronoun: "y", verb: "s'opposer à", examples: ["À cette décision", "À ce changement", "À sa demande", "À cette réforme"] },
  ],
};

// ═══════════════════════════════════════════
// MODE 3: TRANSFORM — rewrite sentence replacing complement with en/y
// ═══════════════════════════════════════════
const TRANSFORM_BANK = {
  "A1-A2": [
    { original: "À quelle heure tu pars de Paris ?", answer: "À quelle heure tu en pars ?", pronoun: "en", verb: "partir de", originalEn: "What time are you leaving Paris?", answerEn: "What time are you leaving from there?" },
    { original: "Tu es déjà sorti de la discothèque ?", answer: "Tu en es déjà sorti ?", pronoun: "en", verb: "sortir de", originalEn: "Did you already leave the club?", answerEn: "Did you already leave from there?" },
    { original: "Tu viens de la gare ?", answer: "Tu en viens ?", pronoun: "en", verb: "venir de", originalEn: "Are you coming from the station?", answerEn: "Are you coming from there?" },
    { original: "Le train arrive de Lyon.", answer: "Il en arrive.", pronoun: "en", verb: "arriver de", originalEn: "The train arrives from Lyon.", answerEn: "It arrives from there." },
    { original: "Nous partons de la maison à 8h.", answer: "Nous en partons à 8h.", pronoun: "en", verb: "partir de", originalEn: "We leave the house at 8am.", answerEn: "We leave from there at 8am." },
    { original: "Elle sort du bureau à 18h.", answer: "Elle en sort à 18h.", pronoun: "en", verb: "sortir de", originalEn: "She leaves the office at 6pm.", answerEn: "She leaves from there at 6pm." },
    { original: "Tu vas à la boulangerie ?", answer: "Tu y vas ?", pronoun: "y", verb: "aller à", originalEn: "Are you going to the bakery?", answerEn: "Are you going there?" },
    { original: "Il habite à Bordeaux.", answer: "Il y habite.", pronoun: "y", verb: "habiter à", originalEn: "He lives in Bordeaux.", answerEn: "He lives there." },
    { original: "Tu retournes au restaurant ce soir ?", answer: "Tu y retournes ce soir ?", pronoun: "y", verb: "retourner à", originalEn: "Are you going back to the restaurant tonight?", answerEn: "Are you going back there tonight?" },
    { original: "Nous allons à la plage demain.", answer: "Nous y allons demain.", pronoun: "y", verb: "aller à", originalEn: "We're going to the beach tomorrow.", answerEn: "We're going there tomorrow." },
    { original: "Je reviens de vacances lundi.", answer: "J'en reviens lundi.", pronoun: "en", verb: "revenir de", originalEn: "I'm coming back from vacation Monday.", answerEn: "I'm coming back from there Monday." },
    { original: "Tu restes à la bibliothèque ?", answer: "Tu y restes ?", pronoun: "y", verb: "rester à", originalEn: "Are you staying at the library?", answerEn: "Are you staying there?" },
  ],
  "B1": [
    { original: "Tu as parlé de ce problème à Marie ?", answer: "Tu lui en as parlé ?", pronoun: "en", verb: "parler de qqch à qqn", originalEn: "Did you talk to Marie about this problem?", answerEn: "Did you talk to her about it?" },
    { original: "Elle se souvient de notre voyage.", answer: "Elle s'en souvient.", pronoun: "en", verb: "se souvenir de", originalEn: "She remembers our trip.", answerEn: "She remembers it." },
    { original: "Tu t'es occupé de la réservation ?", answer: "Tu t'en es occupé ?", pronoun: "en", verb: "s'occuper de", originalEn: "Did you take care of the reservation?", answerEn: "Did you take care of it?" },
    { original: "Il pense souvent à son enfance.", answer: "Il y pense souvent.", pronoun: "y", verb: "penser à", originalEn: "He often thinks about his childhood.", answerEn: "He often thinks about it." },
    { original: "Nous nous intéressons à l'art moderne.", answer: "Nous nous y intéressons.", pronoun: "y", verb: "s'intéresser à", originalEn: "We're interested in modern art.", answerEn: "We're interested in it." },
    { original: "Tu as réfléchi à ma proposition ?", answer: "Tu y as réfléchi ?", pronoun: "y", verb: "réfléchir à", originalEn: "Did you think about my proposal?", answerEn: "Did you think about it?" },
    { original: "Je me suis excusé de mon retard.", answer: "Je m'en suis excusé.", pronoun: "en", verb: "s'excuser de", originalEn: "I apologized for being late.", answerEn: "I apologized for it." },
    { original: "Elle participe au marathon dimanche.", answer: "Elle y participe dimanche.", pronoun: "y", verb: "participer à", originalEn: "She's participating in the marathon Sunday.", answerEn: "She's participating in it Sunday." },
    { original: "Tu reviens de chez le médecin ?", answer: "Tu en reviens ?", pronoun: "en", verb: "revenir de", originalEn: "Are you coming back from the doctor?", answerEn: "Are you coming back from there?" },
    { original: "Il s'est habitué au climat parisien.", answer: "Il s'y est habitué.", pronoun: "y", verb: "s'habituer à", originalEn: "He got used to the Parisian climate.", answerEn: "He got used to it." },
    { original: "Vous avez discuté du budget avec le directeur ?", answer: "Vous en avez discuté avec le directeur ?", pronoun: "en", verb: "discuter de", originalEn: "Did you discuss the budget with the director?", answerEn: "Did you discuss it with the director?" },
    { original: "Je tiens beaucoup à cette montre.", answer: "J'y tiens beaucoup.", pronoun: "y", verb: "tenir à", originalEn: "I care a lot about this watch.", answerEn: "I care a lot about it." },
  ],
  "B2": [
    { original: "Il faut que tu te débarrasses de ces vieux cartons.", answer: "Il faut que tu t'en débarrasses.", pronoun: "en", verb: "se débarrasser de + subjonctif", originalEn: "You need to get rid of these old boxes.", answerEn: "You need to get rid of them." },
    { original: "Elle ne s'attendait pas à cette réaction.", answer: "Elle ne s'y attendait pas.", pronoun: "y", verb: "s'attendre à (imparfait)", originalEn: "She wasn't expecting this reaction.", answerEn: "She wasn't expecting it." },
    { original: "Ils se sont rendu compte de leur erreur trop tard.", answer: "Ils s'en sont rendu compte trop tard.", pronoun: "en", verb: "se rendre compte de", originalEn: "They realized their mistake too late.", answerEn: "They realized it too late." },
    { original: "Tu aurais dû te méfier de cette proposition.", answer: "Tu aurais dû t'en méfier.", pronoun: "en", verb: "se méfier de + conditionnel passé", originalEn: "You should have been wary of this proposal.", answerEn: "You should have been wary of it." },
    { original: "Je me serais préparé à cet examen si j'avais su.", answer: "Je m'y serais préparé si j'avais su.", pronoun: "y", verb: "se préparer à + conditionnel passé", originalEn: "I would have prepared for this exam if I'd known.", answerEn: "I would have prepared for it if I'd known." },
    { original: "Les voisins se sont plaints du bruit toute la nuit.", answer: "Les voisins s'en sont plaints toute la nuit.", pronoun: "en", verb: "se plaindre de", originalEn: "The neighbors complained about the noise all night.", answerEn: "The neighbors complained about it all night." },
    { original: "Il faudrait qu'elle s'oppose à cette décision.", answer: "Il faudrait qu'elle s'y oppose.", pronoun: "y", verb: "s'opposer à + conditionnel + subjonctif", originalEn: "She should oppose this decision.", answerEn: "She should oppose it." },
    { original: "Nous ne nous sommes jamais lassés de cette musique.", answer: "Nous ne nous en sommes jamais lassés.", pronoun: "en", verb: "se lasser de", originalEn: "We never got tired of this music.", answerEn: "We never got tired of it." },
    { original: "Tu t'étais intéressé à ce sujet avant ton voyage ?", answer: "Tu t'y étais intéressé avant ton voyage ?", pronoun: "y", verb: "s'intéresser à + plus-que-parfait", originalEn: "Had you been interested in this topic before your trip?", answerEn: "Had you been interested in it before your trip?" },
    { original: "Elle se serait souvenue de cette date si tu le lui avais rappelé.", answer: "Elle s'en serait souvenue si tu le lui avais rappelé.", pronoun: "en", verb: "se souvenir de + conditionnel passé", originalEn: "She would have remembered this date if you'd reminded her.", answerEn: "She would have remembered it if you'd reminded her." },
  ],
};

// ═══════════════════════════════════════════
// MODE 4: STORY — read paragraph, rewrite repeated parts with en/y
// ═══════════════════════════════════════════
const STORY_BANK = {
  "A1-A2": [
    {
      title: "Le matin de Sophie",
      text: "Sophie sort de la boulangerie. (1) Elle revient de la boulangerie avec deux croissants. Elle mange un croissant dans la rue, puis (2) elle mange un autre croissant chez elle. Ensuite elle va au bureau. (3) Elle arrive au bureau a 9h.",
      textEn: "Sophie leaves the bakery. (1) She comes back from the bakery with two croissants. She eats one croissant in the street, then (2) she eats another croissant at home. Then she goes to the office. (3) She gets to the office at 9 a.m.",
      questions: [
        { num: 1, target: "de la boulangerie", answer: "Elle en revient", verb: "revenir de" },
        { num: 2, target: "un autre croissant", answer: "elle en mange un autre", acceptable: ["elle en mange"], verb: "manger" },
        { num: 3, target: "au bureau", answer: "Elle y arrive", acceptable: ["elle y arrive a"], verb: "arriver a" },
      ],
    },
    {
      title: "Les courses de Paul",
      text: "Paul va au supermarche. (1) Il va au supermarche tous les samedis. Il achete des fruits et (2) il prend beaucoup de fruits. En rentrant, il passe devant la pharmacie mais (3) il n'entre pas dans la pharmacie.",
      textEn: "Paul goes to the supermarket. (1) He goes to the supermarket every Saturday. He buys fruit and (2) takes a lot of fruit. On the way home, he passes the pharmacy but (3) he does not go into the pharmacy.",
      questions: [
        { num: 1, target: "au supermarche", answer: "Il y va", verb: "aller a" },
        { num: 2, target: "de fruits", answer: "il en prend beaucoup", verb: "prendre" },
        { num: 3, target: "dans la pharmacie", answer: "il n'y entre pas", verb: "entrer dans" },
      ],
    },
    {
      title: "Le weekend de Lea",
      text: "Lea part de Marseille vendredi soir. (1) Elle part de Marseille a 18h. Elle va chez ses parents a Lyon. (2) Elle reste chez ses parents a Lyon tout le weekend. Le dimanche, elle fait du gateau et (3) elle donne du gateau a ses voisins.",
      textEn: "Lea leaves Marseille on Friday evening. (1) She leaves Marseille at 6 p.m. She goes to her parents' home in Lyon. (2) She stays at her parents' home in Lyon all weekend. On Sunday, she makes cake and (3) gives cake to her neighbors.",
      questions: [
        { num: 1, target: "de Marseille", answer: "Elle en part", verb: "partir de" },
        { num: 2, target: "chez ses parents a Lyon", answer: "Elle y reste", verb: "rester a" },
        { num: 3, target: "du gateau", answer: "elle en donne", verb: "donner" },
      ],
    },
  ],
  "B1": [
    {
      title: "La preparation de Nina",
      text: "Nina pense a sa presentation depuis le reveil. (1) Elle pense a sa presentation meme sous la douche. Elle relit ensuite ses notes et (2) elle se souvient de ses notes presque par coeur. En arrivant au centre culturel, elle hesite un instant, mais (3) elle entre dans le centre culturel avec assurance. Son ami Karim lui parle d'un atelier photo organise le soir meme. (4) Nina s'interesse tout de suite a cet atelier photo. Comme elle doit encore terminer son diaporama, elle demande a sa soeur de l'aider, car sa soeur s'occupe deja du diaporama pour un autre evenement. (5) Heureusement, sa soeur s'occupe du diaporama tres efficacement. Avant de partir, Karim demande aussi si Nina a deja discute de l'atelier photo avec les autres participants. (6) Nina n'a pas encore discute de l'atelier photo avec eux.",
      textEn: "Nina has been thinking about her presentation since waking up. (1) She thinks about her presentation even in the shower. She then rereads her notes and (2) remembers her notes almost by heart. When she arrives at the community center, she hesitates for a moment, but (3) goes into the community center confidently. Her friend Karim tells her about a photography workshop that evening. (4) Nina immediately becomes interested in that workshop. Since she still has to finish her slideshow, she asks her sister for help, because her sister is already handling the slideshow for another event. (5) Fortunately, her sister is taking care of the slideshow very efficiently. Before leaving, Karim also asks whether Nina has already discussed the workshop with the other participants. (6) Nina has not yet discussed the workshop with them.",
      questions: [
        { num: 1, target: "a sa presentation", answer: "Elle y pense", verb: "penser a" },
        { num: 2, target: "de ses notes", answer: "elle s'en souvient presque par coeur", verb: "se souvenir de" },
        { num: 3, target: "dans le centre culturel", answer: "elle y entre", verb: "entrer dans" },
        { num: 4, target: "a cet atelier photo", answer: "Nina s'y interesse tout de suite", verb: "s'interesser a" },
        { num: 5, target: "du diaporama", answer: "sa soeur s'en occupe tres efficacement", verb: "s'occuper de" },
        { num: 6, target: "de l'atelier photo", answer: "Nina n'en a pas encore discute", verb: "discuter de" },
      ],
    },
    {
      title: "La journee d'Amelie",
      text: "Amelie pense a son entretien d'embauche. (1) Elle pense a son entretien d'embauche depuis ce matin. Sa mere lui a donne des conseils et (2) elle se souvient tres bien des conseils de sa mere. Elle arrive au bureau de recrutement. (3) Elle entre dans le bureau de recrutement avec confiance. Le recruteur parle du poste a pourvoir. (4) Amelie s'interesse beaucoup au poste a pourvoir. A la fin, il lui propose un deuxieme entretien. (5) Elle est ravie de cette proposition.",
      textEn: "Amelie is thinking about her job interview. (1) She has been thinking about her job interview since this morning. Her mother gave her advice and (2) she remembers her mother's advice very well. She arrives at the recruitment office. (3) She goes into the recruitment office confidently. The recruiter talks about the position to be filled. (4) Amelie is very interested in the position to be filled. At the end, he offers her a second interview. (5) She is delighted about this offer.",
      questions: [
        { num: 1, target: "a son entretien d'embauche", answer: "Elle y pense", verb: "penser a" },
        { num: 2, target: "des conseils de sa mere", answer: "elle s'en souvient tres bien", verb: "se souvenir de" },
        { num: 3, target: "dans le bureau de recrutement", answer: "Elle y entre", verb: "entrer dans" },
        { num: 4, target: "au poste a pourvoir", answer: "Amelie s'y interesse beaucoup", verb: "s'interesser a" },
        { num: 5, target: "de cette proposition", answer: "Elle en est ravie", verb: "etre ravi de" },
      ],
    },
  ],
  "B2": [
    {
      title: "Le projet de Thomas",
      text: "Thomas s'est lance dans un projet ambitieux. (1) Il s'est prepare a ce projet ambitieux pendant des mois. Ses collegues se sont moques de son idee, mais (2) il ne s'est pas soucie des moqueries de ses collegues. Le directeur (3) s'est oppose au projet au debut, mais Thomas a insiste. Il s'est rendu compte des risques et (4) il s'est accommode des risques. Finalement, le projet a reussi. (5) Tout le monde se souviendra du projet longtemps. Thomas (6) s'attendait a cette reussite, mais la satisfaction n'en est pas moins grande.",
      textEn: "Thomas started an ambitious project. (1) He prepared for this ambitious project for months. His colleagues made fun of his idea, but (2) he did not worry about his colleagues' mockery. The director (3) was opposed to the project at first, but Thomas insisted. He realized the risks and (4) adapted to the risks. In the end, the project succeeded. (5) Everyone will remember the project for a long time. Thomas (6) expected this success, but the satisfaction is still no less great.",
      questions: [
        { num: 1, target: "a ce projet ambitieux", answer: "Il s'y est prepare", verb: "se preparer a" },
        { num: 2, target: "des moqueries de ses collegues", answer: "il ne s'en est pas soucie", verb: "se soucier de" },
        { num: 3, target: "au projet", answer: "Le directeur s'y est oppose", verb: "s'opposer a" },
        { num: 4, target: "des risques", answer: "il s'en est accommode", verb: "s'accommoder de" },
        { num: 5, target: "du projet", answer: "Tout le monde s'en souviendra", verb: "se souvenir de" },
        { num: 6, target: "a cette reussite", answer: "Thomas s'y attendait", verb: "s'attendre a" },
      ],
    },
    {
      title: "L'expatriation de Claire",
      text: "Claire a quitte la France il y a trois ans. (1) Elle est partie de la France sans hesiter. Elle s'est installee a Seoul et (2) elle s'est vite habituee a la vie a Seoul. Au debut, ses amis lui manquaient. (3) Elle se plaignait souvent du manque de ses amis au telephone. Mais elle s'est rendu compte de sa chance et (4) elle s'est rejouie de sa chance. Maintenant, elle tient a cette vie qu'elle s'est construite. (5) Elle tient a cette vie plus que tout. Si on lui proposait de rentrer, (6) elle ne se resoudrait pas facilement a rentrer.",
      textEn: "Claire left France three years ago. (1) She left France without hesitating. She settled in Seoul and (2) quickly got used to life in Seoul. At first, she missed her friends. (3) She often complained on the phone about missing her friends. But she realized how lucky she was and (4) rejoiced in her good fortune. Now she is attached to the life she has built for herself. (5) She cares about that life more than anything. If someone suggested going back, (6) she would not easily bring herself to go back.",
      questions: [
        { num: 1, target: "de la France", answer: "Elle en est partie", verb: "partir de" },
        { num: 2, target: "a la vie a Seoul", answer: "elle s'y est vite habituee", verb: "s'habituer a" },
        { num: 3, target: "du manque de ses amis", answer: "Elle s'en plaignait souvent", verb: "se plaindre de" },
        { num: 4, target: "de sa chance", answer: "elle s'en est rejouie", verb: "se rejouir de" },
        { num: 5, target: "a cette vie", answer: "Elle y tient plus que tout", verb: "tenir a" },
        { num: 6, target: "a rentrer", answer: "elle ne s'y resoudrait pas facilement", verb: "se resoudre a" },
      ],
    },
  ],
};

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const FRENCH_CHARS = ["é", "è", "ê", "ë", "à", "â", "ù", "û", "ô", "î", "ï", "ç", "œ", "æ", "'"];

const AI_RESPOND = `You are a strict but encouraging French grammar teacher. Evaluate the student's en/y pronoun response.
Respond ONLY with JSON — no markdown, no backticks:
{"verdict":"perfect"|"acceptable"|"minor_errors"|"wrong_pronoun"|"wrong","native_would_understand":true/false,"en_y_correct":true/false,"feedback_fr":"1-2 sentences FR","feedback_en":"2-3 sentences EN with detailed explanation","corrections":["..."],"corrected_sentence":"..."}
Check everything: conjugation, tense, agreement, negation, pronoun order, elision.

CRITICAL FOR WRONG PRONOUN: When the student uses en instead of y or vice versa, your feedback_en MUST explain:
1. Name the specific verb + preposition (e.g. "gouter A", "se souvenir DE")
2. Explain that en/y depends on the VERB's preposition, not whether the noun is a place or thing
3. Give the logic: "The verb [X] takes [a/de], so you use [y/en]. It doesn't matter that [noun] is a thing/place — what matters is the verb's preposition."
Example: "Gouter takes 'a' (gouter a quelque chose), so you need 'y', not 'en'. This isn't about whether Korean food is a place or a thing — en/y always follows the verb's preposition, not the noun."`;

const AI_FILL = `You are a strict but encouraging French grammar teacher. Evaluate a fill-in-the-blank where the student provides what en/y replaces.
Respond ONLY with JSON — no markdown, no backticks:
{"verdict":"perfect"|"acceptable"|"wrong_preposition"|"wrong","native_would_understand":true/false,"correct_preposition":true/false,"feedback_fr":"1-2 sentences FR","feedback_en":"2-3 sentences EN","corrections":["..."]}
Accept creative answers. Check the preposition matches the verb construction.
When the preposition is wrong, explain which preposition the verb takes and why. Name the verb explicitly.`;

const AI_TRANSFORM = `You are a strict but encouraging French grammar teacher. The student must rewrite a sentence replacing the complement with en or y.
Respond ONLY with JSON — no markdown, no backticks:
{"verdict":"perfect"|"acceptable"|"minor_errors"|"wrong_pronoun"|"wrong","native_would_understand":true/false,"en_y_correct":true/false,"feedback_fr":"1-2 sentences FR","feedback_en":"2-3 sentences EN with detailed explanation","corrections":["..."],"corrected_sentence":"..."}
Check pronoun placement, elision, negation, verb form.

CRITICAL FOR WRONG PRONOUN: When the student uses en instead of y or vice versa, explain:
1. Name the verb + its preposition
2. Explain the rule: en replaces "de + X", y replaces "a + X"
3. Clarify that it's the verb's preposition that decides, not the type of noun`;

const AI_STORY = `You are a strict but encouraging French grammar teacher. The student reads a short French passage where repeated complements are numbered in context.
For each numbered item, the student must rewrite that part more naturally using en or y.
Respond ONLY with JSON — no markdown, no backticks:
{"verdict":"perfect"|"acceptable"|"wrong","feedback_fr":"1-2 sentences FR","feedback_en":"2-3 sentences EN","corrections":["..."]}
Be flexible with wording, but the rewrite must use the correct pronoun and natural word order. For wrong answers, explain how the repeated phrase should be reduced with en or y.`;

function renderStoryText(text, questions = []) {
  const segments = text.split(/(\(\d+\))/g);

  return segments.map((segment, index) => {
    const markerMatch = segment.match(/^\((\d+)\)$/);
    if (markerMatch) {
      return (
        <span key={`marker-${markerMatch[1]}-${index}`} className="font-semibold text-brand-text">
          {segment}
        </span>
      );
    }

    const previousMarker = segments[index - 1];
    const numMatch = previousMarker?.match(/^\((\d+)\)$/);
    const activeQuestion = numMatch
      ? questions.find(item => String(item.num) === numMatch[1])
      : null;

    if (!activeQuestion || !activeQuestion.target || !segment.includes(activeQuestion.target)) {
      return <span key={`story-${index}`}>{segment}</span>;
    }

    const targetIndex = segment.indexOf(activeQuestion.target);
    const before = segment.slice(0, targetIndex);
    const target = segment.slice(targetIndex, targetIndex + activeQuestion.target.length);
    const after = segment.slice(targetIndex + activeQuestion.target.length);

    return (
      <span key={`story-${activeQuestion.num}-${index}`}>
        {before}
        <span className="rounded-md bg-sky-100 px-1.5 py-0.5 font-semibold text-sky-700">{target}</span>
        {after}
      </span>
    );
  });
}

function getVerdictMeta(verdict) {
  const map = {
    perfect: { c: "#22C55E", bg: "#DCFCE7", label: "Correct" },
    acceptable: { c: "#D97706", bg: "#FEF3C7", label: "Mostly right" },
    minor_errors: { c: "#D97706", bg: "#FEF3C7", label: "Needs polish" },
    wrong_pronoun: { c: "#EF4444", bg: "#FEE2E2", label: "Wrong pronoun" },
    wrong_preposition: { c: "#EF4444", bg: "#FEE2E2", label: "Wrong preposition" },
    wrong: { c: "#EF4444", bg: "#FEE2E2", label: "Try again" },
  };

  return map[verdict] || map.wrong;
}

export default function EnYPractice() {
  const [level, setLevel] = useState(null);
  const [mode, setMode] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [polarities, setPolarities] = useState([]);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [storyAnswers, setStoryAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState({ perfect: 0, ok: 0, wrong: 0, total: 0 });
  const [done, setDone] = useState(false);
  const [streak, setStreak] = useState(0);
  const [listening, setListening] = useState(false);
  const [voiceOk, setVoiceOk] = useState(false);
  const [showChars, setShowChars] = useState(false);
  const [activeStoryInput, setActiveStoryInput] = useState(null);
  const [showCustomize, setShowCustomize] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState("B1");
  const [selectedMode, setSelectedMode] = useState("transform");
  const inputRef = useRef(null);
  const recRef = useRef(null);

  // ── GAMIFICATION STATE (persisted in localStorage-like React state) ──
  const [dailyStreak, setDailyStreak] = useState(0);
  const [todayXP, setTodayXP] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [dailyGoalMet, setDailyGoalMet] = useState(false);
  const [sessionsToday, setSessionsToday] = useState(0);
  const [lastPracticeDate, setLastPracticeDate] = useState("");
  const [showDailyReminder, setShowDailyReminder] = useState(true);

  const DAILY_XP_GOAL = 30;
  const XP_PERFECT = 10;
  const XP_OK = 5;
  const XP_WRONG = 1;
  const N = 8;

  // Check daily reset on mount
  useEffect(() => {
    const today = new Date().toDateString();
    if (lastPracticeDate && lastPracticeDate !== today) {
      // New day — reset daily counters
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (lastPracticeDate === yesterday.toDateString()) {
        // Consecutive day — keep streak
      } else {
        setDailyStreak(0); // Streak broken
      }
      setTodayXP(0);
      setHearts(5);
      setDailyGoalMet(false);
      setSessionsToday(0);
      setShowDailyReminder(true);
    }
  }, []);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      setVoiceOk(true);
      const r = new SR();
      r.lang = "fr-FR"; r.interimResults = false; r.maxAlternatives = 1; r.continuous = false;
      r.onresult = (e) => {
        const t = e.results[0][0].transcript;
        if (activeStoryInput !== null) {
          setStoryAnswers(prev => ({ ...prev, [activeStoryInput]: t }));
        } else {
          setInput(t);
        }
        setListening(false);
      };
      r.onerror = () => setListening(false);
      r.onend = () => setListening(false);
      recRef.current = r;
    }
  }, [activeStoryInput]);

  function start(lvl, md) {
    setLevel(lvl); setMode(md);
    const bank = md === "respond" ? RESPOND_BANK : md === "fill" ? FILL_BANK : md === "transform" ? TRANSFORM_BANK : STORY_BANK;
    const sh = shuffleArray(bank[lvl]).slice(0, md === "story" ? Math.min(3, bank[lvl].length) : N);
    setQuestions(sh);
    setPolarities(md === "respond" ? sh.map(() => POLARITY[Math.floor(Math.random() * 2)]) : []);
    setIdx(0); setInput(""); setResult(null); setStoryAnswers({});
    setScore({ perfect: 0, ok: 0, wrong: 0, total: 0 });
    setDone(false); setStreak(0); setShowChars(false); setActiveStoryInput(null);
  }

  function toggleMic(storyNum) {
    if (!recRef.current) return;
    if (listening) { recRef.current.stop(); setListening(false); return; }
    if (storyNum !== undefined) setActiveStoryInput(storyNum);
    else setActiveStoryInput(null);
    setListening(true); recRef.current.start();
  }

  function insertChar(ch) {
    if (!inputRef.current) return;
    const el = inputRef.current;
    const s = el.selectionStart, e = el.selectionEnd;
    const nv = input.substring(0, s) + ch + input.substring(e);
    setInput(nv);
    setTimeout(() => { el.focus(); el.setSelectionRange(s + ch.length, s + ch.length); }, 0);
  }

  // ── OFFLINE TEXT COMPARISON UTILS ──
  function norm(t) {
    return t.toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // strip accents: é→e, à→a, ç→c
      .replace(/[\u2019\u2018']/g, "'")
      .replace(/[.,!?;:…""«»\-—]/g, "")
      .replace(/\s+/g, " ").trim();
  }

  function similarity(a, b) {
    const wa = norm(a).split(" ");
    const wb = norm(b).split(" ");
    const common = wa.filter(w => wb.includes(w)).length;
    return common / Math.max(wa.length, wb.length);
  }

  function tokens(text) {
    return norm(text).split(" ").filter(Boolean);
  }

  function orderSimilarity(a, b) {
    const ta = tokens(a);
    const tb = tokens(b);
    const dp = Array.from({ length: ta.length + 1 }, () => Array(tb.length + 1).fill(0));

    for (let i = 1; i <= ta.length; i++) {
      for (let j = 1; j <= tb.length; j++) {
        if (ta[i - 1] === tb[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1] + 1;
        } else {
          dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
      }
    }

    return dp[ta.length][tb.length] / Math.max(ta.length, tb.length, 1);
  }

  function hasPronouns(text) {
    const n = norm(text);
    return { en: /\ben\b/.test(n), y: /\by\b/.test(n) };
  }

  function needsPronouns(ref) {
    return hasPronouns(ref);
  }

  function storyVariants(item) {
    return [item.answer, ...(item.acceptable || [])].filter(Boolean);
  }

  function bestStoryMatch(userAns, item) {
    const variants = storyVariants(item);
    let best = { sim: 0, orderSim: 0, target: variants[0] || item.answer };

    variants.forEach(variant => {
      const sim = similarity(userAns, variant);
      const orderSim = orderSimilarity(userAns, variant);
      if (sim > best.sim || (sim === best.sim && orderSim > best.orderSim)) {
        best = { sim, orderSim, target: variant };
      }
    });

    return best;
  }

  function evaluateStoryItem(userAns, item) {
    const userP = hasPronouns(userAns);
    const refP = needsPronouns(item.answer);
    const expectedPronoun = refP.en ? "en" : "y";
    const wrongPronoun = refP.en ? userP.y && !userP.en : userP.en && !userP.y;
    const missingPronoun = refP.en ? !userP.en : !userP.y;

    if (wrongPronoun) {
      return {
        ok: false,
        severity: "wrong",
        correction: `(${item.num}) ${item.answer} (${item.verb})`,
      };
    }

    if (missingPronoun) {
      return {
        ok: false,
        severity: "wrong",
        correction: `(${item.num}) Add ${expectedPronoun}: ${item.answer} (${item.verb})`,
      };
    }

    const best = bestStoryMatch(userAns, item);
    const trimmedUser = norm(userAns);
    const trimmedBest = norm(best.target);
    const startsWithModel = trimmedUser.startsWith(trimmedBest);
    const tinyExtraTail = startsWithModel && trimmedUser.slice(trimmedBest.length).trim().length <= 2;

    if ((best.sim >= 0.92 && best.orderSim >= 0.92) || tinyExtraTail) {
      return { ok: true, severity: "perfect" };
    }

    if (best.sim >= 0.7 && best.orderSim >= 0.7) {
      return {
        ok: true,
        severity: "acceptable",
        correction: `(${item.num}) ${item.answer} (${item.verb})`,
      };
    }

    return {
      ok: false,
      severity: "wrong",
      correction: `(${item.num}) ${item.answer} (${item.verb})`,
    };
  }

  // Offline eval for RESPOND and TRANSFORM (have reference answers)
  function offlineEvalRef(userAns, ref, concept) {
    const nu = norm(userAns);
    const nr = norm(ref);
    if (nu === nr) {
      return { verdict: "perfect", native_would_understand: true, en_y_correct: true,
        feedback_fr: "Parfait, exactement la bonne reponse !", feedback_en: "Exactly right.",
        corrections: [], corrected_sentence: userAns, ref };
    }
    const userP = hasPronouns(userAns);
    const refP = needsPronouns(ref);

    // Extract verb info from concept string for better explanations
    const verbInfo = concept || "";

    // Wrong pronoun: used en instead of y or vice versa
    if (refP.en && !refP.y && !userP.en && userP.y) {
      return { verdict: "wrong_pronoun", native_would_understand: false, en_y_correct: false,
        feedback_fr: `Tu as utilise « y » au lieu de « en ». ${verbInfo ? `Le verbe ici est « ${verbInfo} ».` : ""} Ce verbe prend « de », donc il faut « en ».`,
        feedback_en: `You used 'y' instead of 'en'. The choice between en/y depends on the verb's preposition, not whether the noun is a place or a thing. ${verbInfo ? `Here the construction is '${verbInfo}' — ` : ""}this verb takes 'de', so you need 'en' (en replaces 'de + something').`,
        corrections: ["en replaces de + noun", "y replaces a + noun", "Always look at the verb's preposition, not the noun"], corrected_sentence: ref, ref };
    }
    if (refP.y && !refP.en && !userP.y && userP.en) {
      return { verdict: "wrong_pronoun", native_would_understand: false, en_y_correct: false,
        feedback_fr: `Tu as utilise « en » au lieu de « y ». ${verbInfo ? `Le verbe ici est « ${verbInfo} ».` : ""} Ce verbe prend « a », donc il faut « y ».`,
        feedback_en: `You used 'en' instead of 'y'. The choice between en/y depends on the verb's preposition, not whether the noun is a place or a thing. ${verbInfo ? `Here the construction is '${verbInfo}' — ` : ""}this verb takes 'a', so you need 'y' (y replaces 'a + something').`,
        corrections: ["y replaces a + noun", "en replaces de + noun", "Always look at the verb's preposition, not the noun"], corrected_sentence: ref, ref };
    }

    // Neither pronoun used
    if ((refP.en && !userP.en) || (refP.y && !userP.y)) {
      const missing = refP.en ? "en" : "y";
      const prep = refP.en ? "de" : "a";
      return { verdict: "wrong", native_would_understand: false, en_y_correct: false,
        feedback_fr: `Il manque le pronom « ${missing} » dans ta reponse. ${verbInfo ? `Le verbe « ${verbInfo} » prend « ${prep} ».` : ""}`,
        feedback_en: `Your answer is missing the pronoun '${missing}'. ${verbInfo ? `The construction '${verbInfo}' takes '${prep}', ` : ""}so you replace '${prep} + noun' with '${missing}' placed before the verb.`,
        corrections: [`Add '${missing}' before the verb`, `${missing} replaces '${prep} + noun'`], corrected_sentence: ref, ref };
    }

    // Right pronoun, check similarity and word order
    const sim = similarity(userAns, ref);
    const orderSim = orderSimilarity(userAns, ref);
    const enYOk = (refP.en ? userP.en : true) && (refP.y ? userP.y : true);

    if (sim >= 0.92 && orderSim >= 0.95 && enYOk) {
      return { verdict: "perfect", native_would_understand: true, en_y_correct: true,
        feedback_fr: "Très bien ! La réponse est correcte.",
        feedback_en: "Correct! Right pronoun and structure.",
        corrections: [], corrected_sentence: userAns, ref };
    }
    if (sim >= 0.72 && orderSim >= 0.9 && enYOk) {
      return { verdict: "acceptable", native_would_understand: true, en_y_correct: true,
        feedback_fr: "Le pronom est bon, mais vérifie la structure.",
        feedback_en: "Right pronoun, but check your sentence structure against the model.",
        corrections: ["Compare avec le modèle"], corrected_sentence: ref, ref };
    }

    return { verdict: "wrong", native_would_understand: false, en_y_correct: enYOk,
      feedback_fr: "Ta réponse est assez éloignée du modèle. Regarde la correction.",
      feedback_en: "Your answer differs significantly from the expected one. Study the correction.",
      corrections: [], corrected_sentence: ref, ref };
  }

  function enforceStrictReferenceGrammar(parsed, userAns, ref, concept) {
    if (!parsed || !ref) return parsed;

    const positiveVerdicts = ["perfect", "acceptable", "minor_errors"];
    if (!positiveVerdicts.includes(parsed.verdict)) return parsed;

    const sim = similarity(userAns, ref);
    const orderSim = orderSimilarity(userAns, ref);
    const userP = hasPronouns(userAns);
    const refP = needsPronouns(ref);
    const enYOk = (refP.en ? userP.en : true) && (refP.y ? userP.y : true);

    if (enYOk && sim >= 0.92 && orderSim >= 0.95) {
      return parsed;
    }

    if (enYOk && sim >= 0.72 && orderSim >= 0.9) {
      return {
        ...parsed,
        verdict: "acceptable",
        native_would_understand: true,
        en_y_correct: true,
        feedback_fr: "Le pronom est bon, mais la grammaire ou l'ordre des mots doit etre plus precis.",
        feedback_en: "The pronoun choice is right, but the grammar or word order does not fully match correct French.",
        corrections: [...new Set([...(parsed.corrections || []), "Compare avec le modele"])],
        corrected_sentence: ref,
        ref,
      };
    }

    return {
      ...parsed,
      verdict: "wrong",
      native_would_understand: false,
      en_y_correct: enYOk,
      feedback_fr: `Le pronom est peut-etre bon, mais la phrase n'est pas grammaticalement correcte. ${concept ? `Verifie la structure de ${concept}.` : ""}`,
      feedback_en: "This should not count as correct: even with the right pronoun, the sentence structure or word order is not grammatical French.",
      corrections: [...new Set([...(parsed.corrections || []), "Compare avec le modele"])],
      corrected_sentence: ref,
      ref,
    };
  }
  // Offline eval for FILL (check preposition)
  function offlineEvalFill(userAns, q) {
    const n = norm(userAns);
    const raw = userAns.toLowerCase().replace(/[\u2019\u2018]/g, "'").trim();
    const needsDe = q.pronoun === "en";

    // Check preposition — check both normalized and raw to catch d'amour, d'aide etc
    const dePattern = /^(de |du |d'|d'|des |de la |de l'|de l')/;
    const aPattern = /^(a |au |aux |a la |a l'|a l'|en )/;

    const hasCorrectPrep = needsDe
      ? (dePattern.test(n) || dePattern.test(raw))
      : (aPattern.test(n) || aPattern.test(raw));

    const hasWrongPrep = needsDe
      ? (aPattern.test(n) || aPattern.test(raw))
      : (dePattern.test(n) || dePattern.test(raw));

    // Accept any answer with correct preposition + content
    if (hasCorrectPrep && (n.split(" ").length >= 1) && n.length >= 3) {
      return { verdict: "perfect", native_would_understand: true, correct_preposition: true,
        feedback_fr: "Bon complement avec la bonne preposition !",
        feedback_en: "Good complement with the right preposition.",
        corrections: [], examples: q.examples };
    }

    if (hasWrongPrep) {
      const expected = needsDe ? "de/du/des/d'" : "a/au/aux";
      return { verdict: "wrong_preposition", native_would_understand: false, correct_preposition: false,
        feedback_fr: `Mauvaise preposition. « ${q.pronoun} » remplace un complement avec « ${expected} ».`,
        feedback_en: `Wrong preposition. '${q.pronoun}' replaces a complement with '${expected}'.`,
        corrections: [`Utilise « ${expected} »`], examples: q.examples };
    }

    // Bare noun without preposition — still acceptable
    if (n.length >= 2) {
      const hint = needsDe ? "du/de la/des/d'" : "au/a la/aux";
      return { verdict: "acceptable", native_would_understand: true, correct_preposition: false,
        feedback_fr: `Bon mot ! Ajoute la preposition : « ${hint} » devant.`,
        feedback_en: `Right idea! Add the preposition: '${hint}' before your answer.`,
        corrections: [`Ajoute « ${hint} » devant`], examples: q.examples };
    }

    return { verdict: "wrong", native_would_understand: false, correct_preposition: false,
      feedback_fr: "Reponse trop courte. Donne un complement.",
      feedback_en: "Answer too short. Provide a complement.",
      corrections: ["Ex: " + q.examples[0]], examples: q.examples };
  }

  // Offline eval for STORY
  function offlineEvalStory(storyAnswers, q) {
    let perfect = 0;
    let acceptable = 0;
    const corrections = [];

    q.questions.forEach(item => {
      const evaluation = evaluateStoryItem(storyAnswers[item.num] || "", item);
      if (evaluation.ok && evaluation.severity === "perfect") perfect++;
      else if (evaluation.ok) {
        acceptable++;
        if (evaluation.correction) corrections.push(evaluation.correction);
      } else if (evaluation.correction) corrections.push(evaluation.correction);
    });

    const score = perfect + acceptable * 0.75;
    const ratio = score / q.questions.length;

    if (perfect === q.questions.length) {
      return {
        verdict: "perfect",
        feedback_fr: "Parfait. Tu as bien raccourci chaque passage avec en ou y.",
        feedback_en: "You rewrote every numbered part naturally with the right pronoun.",
        corrections: [],
        details: q.questions,
      };
    }

    if (ratio >= 0.6) {
      return {
        verdict: "acceptable",
        feedback_fr: `${perfect + acceptable}/${q.questions.length} bonnes reformulations. Le choix de en/y est globalement bon, mais verifie encore quelques details.`,
        feedback_en: `${perfect + acceptable}/${q.questions.length} rewrites work. The en/y logic is mostly right, but a few forms still need tightening.`,
        corrections,
        details: q.questions,
      };
    }

    return {
      verdict: "wrong",
      feedback_fr: `Seulement ${perfect + acceptable}/${q.questions.length} bonnes reformulations. Relis le passage et verifie bien le pronom et l'ordre des mots.`,
      feedback_en: `Only ${perfect + acceptable}/${q.questions.length} rewrites work. Recheck both the en/y choice and the word order in each sentence.`,
      corrections,
      details: q.questions,
    };
  }
  // ── API CALL WITH FALLBACK ──
  async function callAI(system, userMsg) {
    const res = await fetch("/api/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, system, messages: [{ role: "user", content: userMsg }] }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    const txt = data.content.map(i => i.text || "").join("");
    return JSON.parse(txt.replace(/```json|```/g, "").trim());
  }

  async function submit() {
    if (loading || result) return;
    const q = questions[idx];

    if (mode === "story") {
      const unanswered = q.questions.filter(item => !storyAnswers[item.num]?.trim());
      if (unanswered.length > 0) return;
    } else if (!input.trim()) return;

    setLoading(true);
    let parsed;
    try {
      if (mode === "respond") {
        const pol = polarities[idx];
        const ref = pol === "positif" ? q.correctPos : q.correctNeg;
        parsed = await callAI(AI_RESPOND, `Question: "${q.prompt}"\nPolarity: ${pol}\nStudent: "${input}"\nReference: "${ref}"\nConcept: ${q.concept}`);
        parsed.ref = ref;
      } else if (mode === "fill") {
        parsed = await callAI(AI_FILL, `Sentence: "${q.sentence}"\nPronoun: ${q.pronoun}\nVerb: ${q.verb}\nExamples: ${q.examples.join(", ")}\nStudent: "${input}"`);
        parsed.examples = q.examples;
      } else if (mode === "transform") {
        parsed = await callAI(AI_TRANSFORM, `Original: "${q.original}"\nExpected: "${q.answer}"\nPronoun needed: ${q.pronoun}\nVerb: ${q.verb}\nStudent: "${input}"`);
        parsed.ref = q.answer;
      } else {
        parsed = offlineEvalStory(storyAnswers, q);
        parsed.details = q.questions;
      }
    } catch {
      // ── OFFLINE FALLBACK ──
      if (mode === "respond") {
        const pol = polarities[idx];
        const ref = pol === "positif" ? q.correctPos : q.correctNeg;
        parsed = offlineEvalRef(input, ref, q.concept);
      } else if (mode === "fill") {
        parsed = offlineEvalFill(input, q);
      } else if (mode === "transform") {
        parsed = offlineEvalRef(input, q.answer, q.verb);
        parsed.ref = q.answer;
      } else {
        parsed = offlineEvalStory(storyAnswers, q);
        parsed.details = q.questions;
      }
      parsed.isOffline = true;
    }

    if (mode === "respond") {
      const submitPol = polarities[idx];
      const ref = parsed?.ref || (submitPol === "positif" ? q.correctPos : q.correctNeg);
      parsed = enforceStrictReferenceGrammar(parsed, input, ref, q.concept);
    } else if (mode === "transform") {
      parsed = enforceStrictReferenceGrammar(parsed, input, parsed?.ref || q.answer, q.verb);
    }

    setResult(parsed);
    const isGood = parsed.verdict === "perfect";
    const isOk = ["acceptable", "minor_errors"].includes(parsed.verdict);
    let xpEarned = 0;
    if (isGood) {
      setScore(s => ({ ...s, perfect: s.perfect + 1, total: s.total + 1 }));
      setStreak(s => s + 1);
      xpEarned = XP_PERFECT;
    } else if (isOk) {
      setScore(s => ({ ...s, ok: s.ok + 1, total: s.total + 1 }));
      setStreak(0);
      xpEarned = XP_OK;
    } else {
      setScore(s => ({ ...s, wrong: s.wrong + 1, total: s.total + 1 }));
      setStreak(0);
      setHearts(h => Math.max(0, h - 1));
      xpEarned = XP_WRONG;
    }
    parsed.xpEarned = xpEarned;
    setTodayXP(x => {
      const newXP = x + xpEarned;
      if (newXP >= DAILY_XP_GOAL && !dailyGoalMet) {
        setDailyGoalMet(true);
        setDailyStreak(s => s + 1);
      }
      return newXP;
    });
    setTotalXP(x => x + xpEarned);
    setLastPracticeDate(new Date().toDateString());
    setLoading(false);
  }

  function next() {
    if (hearts <= 0) { setDone(true); return; }
    if (idx + 1 >= questions.length) { setSessionsToday(s => s + 1); setDone(true); }
    else { setIdx(i => i + 1); setInput(""); setResult(null); setShowChars(false); setStoryAnswers({}); setActiveStoryInput(null); }
  }

  useEffect(() => { if (level && !result && inputRef.current) inputRef.current.focus(); }, [level, idx, result]);

  const q = questions[idx];
  const pol = polarities?.[idx];

  const VS = {
    perfect: { c: "#22C55E", bg: "#DCFCE7", label: "Correct" },
    acceptable: { c: "#D97706", bg: "#FEF3C7", label: "Mostly right" },
    minor_errors: { c: "#D97706", bg: "#FEF3C7", label: "Needs polish" },
    wrong_pronoun: { c: "#EF4444", bg: "#FEE2E2", label: "Wrong pronoun" },
    wrong_preposition: { c: "#EF4444", bg: "#FEE2E2", label: "Wrong preposition" },
    wrong: { c: "#EF4444", bg: "#FEE2E2", label: "Try again" },
  };

  const MODES_CONFIG = [
    { id: "respond", title: "Répondre", desc: "Answer daily questions" },
    { id: "fill", title: "Compléter", desc: "Complete the sentence freely" },
    { id: "transform", title: "Transformer", desc: "Rewrite more naturally" },
    { id: "story", title: "Histoire", desc: "Edit a short passage" },
  ];

  const v = result ? (VS[result.verdict] || VS.wrong) : null;
  const modeTitle = MODES_CONFIG.find(m => m.id === mode)?.title;
  const baseInputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-base text-brand-text outline-none transition placeholder:text-brand-muted focus:border-brand-primary focus:ring-4 focus:ring-brand-primary/10";
  const feedbackInputClass = v
    ? `${baseInputClass} ${v.c === "#22C55E" ? "border-brand-success bg-green-50" : v.c === "#D97706" ? "border-amber-400 bg-amber-50" : "border-brand-danger bg-red-50"}`
    : baseInputClass;
  const progress = questions.length ? ((idx + (result ? 1 : 0)) / questions.length) * 100 : 0;

  if (!level) {
    const xpPct = Math.min(100, Math.round((todayXP / DAILY_XP_GOAL) * 100));
    const recommendedMode = ["respond", "fill", "transform", "story"][sessionsToday % 4];
    const recommendedLevel = LEVELS[Math.min(sessionsToday % 3, LEVELS.length - 1)];
    const activeLevel = selectedLevel || recommendedLevel;
    const activeMode = selectedMode || recommendedMode;
    const activeModeTitle = MODES_CONFIG.find(m => m.id === activeMode)?.title;
    const recommendedModeTitle = MODES_CONFIG.find(m => m.id === recommendedMode)?.title;

    return (
      <PracticeShell>
        <section className="space-y-10 pt-4">
          <div className="space-y-6">
            <p className="text-sm font-medium text-brand-primary">French daily practice</p>
            <div className="space-y-4">
              <h1 className="max-w-[13ch] text-[31px] font-bold leading-[1.02] tracking-[-0.03em] text-brand-text">
                Build a daily French practice habit.
              </h1>
              <p className="max-w-[32ch] text-[16px] leading-6 text-brand-muted">
                Practice a short set each day and get feedback as you go, without turning your first screen into a menu.
              </p>
            </div>

            <button
              type="button"
              onClick={() => start(activeLevel, activeMode)}
              className="w-full rounded-2xl bg-brand-primary px-5 py-4 text-left text-white transition hover:bg-[#4d31ad]"
            >
              <p className="text-lg font-bold leading-tight">Start today's practice</p>
              <p className="mt-1 text-sm text-white/75">
                {activeLevel} · {activeModeTitle}
              </p>
            </button>
          </div>

          <div className="space-y-5 rounded-3xl border border-brand-primary/10 bg-white/70 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-brand-muted">Today</p>
                <p className="mt-1 text-lg font-bold text-brand-text">
                  {todayXP >= DAILY_XP_GOAL ? "Daily goal reached" : `${DAILY_XP_GOAL - todayXP} XP left today`}
                </p>
              </div>
              <div className="rounded-full bg-brand-primary/10 px-3 py-1 text-sm font-medium text-brand-primary">
                {todayXP}/{DAILY_XP_GOAL}
              </div>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-brand-primary/10">
              <div
                className={`h-full rounded-full transition-all duration-300 ${dailyGoalMet ? "bg-brand-success" : "bg-brand-primary"}`}
                style={{ width: `${xpPct}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1">
              <div>
                <p className="text-[13px] text-brand-muted">Streak</p>
                <p className="mt-1 text-2xl font-bold tracking-[-0.02em] text-brand-text">{dailyStreak}</p>
              </div>
              <div>
                <p className="text-[13px] text-brand-muted">Total XP</p>
                <p className="mt-1 text-2xl font-bold tracking-[-0.02em] text-brand-text">{totalXP}</p>
              </div>
            </div>

            <div className="space-y-3 border-t border-brand-primary/10 pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-brand-muted">Current session</p>
                  <p className="mt-1 text-base font-bold text-brand-text">
                    {activeLevel} · {activeModeTitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCustomize(true)}
                  className="rounded-full bg-brand-primary/10 px-4 py-2 text-sm font-medium text-brand-primary transition hover:bg-brand-primary/15"
                >
                  Customize session
                </button>
              </div>
              <p className="text-sm text-brand-muted">
                Recommended today: {recommendedLevel} · {recommendedModeTitle}
              </p>
            </div>
          </div>

          {hearts <= 0 ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-brand-danger">
              No hearts left today. Come back tomorrow for a fresh session.
            </div>
          ) : null}

          {showCustomize ? (
            <div className="fixed inset-0 z-50 flex items-end bg-[#1f2937]/35 p-4 sm:items-center sm:justify-center">
              <div className="w-full max-w-md rounded-[28px] bg-[#fcfaf6] p-5 shadow-card">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-brand-primary">Customize session</p>
                    <h2 className="mt-1 text-2xl font-bold tracking-[-0.02em] text-brand-text">
                      Choose how you want to practice.
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCustomize(false)}
                    className="rounded-full bg-white px-3 py-2 text-sm font-medium text-brand-muted"
                  >
                    Close
                  </button>
                </div>

                <div className="mt-6 space-y-6">
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-brand-muted">Level</p>
                    <div className="grid grid-cols-3 gap-2">
                      {LEVELS.map(option => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedLevel(option)}
                          className={`rounded-2xl px-3 py-3 text-sm font-medium transition ${
                            activeLevel === option
                              ? "bg-brand-primary text-white"
                              : "bg-white text-brand-text ring-1 ring-brand-primary/10 hover:ring-brand-primary/30"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm font-medium text-brand-muted">Exercise type</p>
                    <div className="flex flex-wrap gap-2">
                      {MODES_CONFIG.map(option => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setSelectedMode(option.id)}
                          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                            activeMode === option.id
                              ? "bg-brand-primary text-white"
                              : "bg-white text-brand-text ring-1 ring-brand-primary/10 hover:ring-brand-primary/30"
                          }`}
                        >
                          {option.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowCustomize(false)}
                    className="flex-1 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-brand-text ring-1 ring-brand-primary/10"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCustomize(false);
                      start(activeLevel, activeMode);
                    }}
                    className="flex-1 rounded-2xl bg-brand-primary px-4 py-3 text-sm font-medium text-white"
                  >
                    Start this session
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </section>
      </PracticeShell>
    );
  }

  if (done) {
    const pct = score.total > 0 ? Math.round((score.perfect / score.total) * 100) : 0;
    const sessionXP = score.perfect * XP_PERFECT + score.ok * XP_OK + score.wrong * XP_WRONG;
    const xpPct = Math.min(100, Math.round((todayXP / DAILY_XP_GOAL) * 100));
    const outOfHearts = hearts <= 0;

    return (
      <PracticeShell>
        <section className="space-y-6 rounded-[28px] bg-white p-6 text-center shadow-card">
          <div className="space-y-2">
            <p className={`text-5xl font-semibold ${pct >= 70 ? "text-brand-success" : pct >= 40 ? "text-amber-600" : "text-brand-danger"}`}>
              +{sessionXP} XP
            </p>
            <h1 className="text-3xl font-semibold text-brand-text">
              {pct >= 80 ? "Excellent session" : pct >= 50 ? "Good effort" : "Keep practicing"}
            </h1>
            <p className="text-base text-brand-muted">
              {level} - {modeTitle}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-green-50 p-4">
              <p className="text-2xl font-semibold text-brand-success">{score.perfect}</p>
              <p className="text-sm text-brand-muted">Correct</p>
            </div>
            <div className="rounded-2xl bg-amber-50 p-4">
              <p className="text-2xl font-semibold text-amber-600">{score.ok}</p>
              <p className="text-sm text-brand-muted">Close</p>
            </div>
            <div className="rounded-2xl bg-red-50 p-4">
              <p className="text-2xl font-semibold text-brand-danger">{score.wrong}</p>
              <p className="text-sm text-brand-muted">Review</p>
            </div>
          </div>

          <div className="rounded-2xl bg-brand-canvas p-4 text-left">
            <div className="mb-3 flex items-center justify-between text-sm text-brand-muted">
              <span>Daily goal</span>
              <span>{todayXP} / {DAILY_XP_GOAL} XP</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-brand-primary/10">
              <div
                className={`h-full rounded-full transition-all duration-300 ${dailyGoalMet ? "bg-brand-success" : "bg-brand-primary"}`}
                style={{ width: `${xpPct}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-2xl bg-brand-canvas p-4">
            <div>
              <p className="text-2xl font-semibold text-brand-text">{dailyStreak}</p>
              <p className="text-sm text-brand-muted">day streak</p>
            </div>
            <div>
              <p className={`text-2xl font-semibold ${hearts <= 1 ? "text-brand-danger" : "text-brand-text"}`}>{hearts}</p>
              <p className="text-sm text-brand-muted">hearts left</p>
            </div>
          </div>

          {outOfHearts ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-left text-sm text-brand-danger">
              No hearts left today. Come back tomorrow.
            </div>
          ) : (
            <button
              type="button"
              onClick={() => start(level, mode)}
              className={`w-full rounded-xl px-4 py-3 text-base font-medium text-white transition ${
                dailyGoalMet ? "bg-brand-success hover:bg-green-600" : "bg-brand-primary hover:bg-[#4d31ad]"
              }`}
            >
              {dailyGoalMet ? "Practice more" : `${DAILY_XP_GOAL - todayXP} XP to daily goal`}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setLevel(null);
              setMode(null);
            }}
            className="w-full rounded-xl border border-brand-primary/20 bg-white px-4 py-3 text-base font-medium text-brand-primary transition hover:border-brand-primary/40"
          >
            Back to menu
          </button>
        </section>
      </PracticeShell>
    );
  }

  const instruction =
    mode === "respond"
      ? "Replace with en or y"
      : mode === "fill"
        ? "Complete with the missing complement"
        : mode === "transform"
          ? "Rewrite using en or y"
          : "Rewrite each numbered part with en or y";

  const label =
    mode === "respond"
      ? "Question"
      : mode === "fill"
        ? "Complete"
        : mode === "transform"
          ? "Transform"
          : "Story";

  const question =
    mode === "respond" ? q.prompt : mode === "fill" ? q.sentence : mode === "transform" ? q.original : q.title;

  const inputContent =
    mode === "story" ? (
      <div className="space-y-4 text-left">
        <div className="rounded-2xl bg-brand-canvas p-4 text-base leading-7 text-brand-text">{renderStoryText(q.text, q.questions)}</div>
        <p className="text-sm text-brand-muted">Rewrite each numbered sentence more naturally with en or y.</p>
        <div className="space-y-3">
          {q.questions.map(item => (
            <div key={item.num} className="space-y-2 rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-sm font-medium text-brand-primary">
                ({item.num}) Rewrite
              </p>
              <input
                className={`${feedbackInputClass} text-left`}
                value={storyAnswers[item.num] || ""}
                onChange={e => setStoryAnswers(prev => ({ ...prev, [item.num]: e.target.value }))}
                placeholder="Write the shorter en/y version..."
                disabled={!!result || loading}
                autoComplete="on"
                autoCorrect="on"
                autoCapitalize="sentences"
                spellCheck={true}
                lang="fr"
              />
              {result ? <p className="text-sm text-brand-muted">-&gt; {item.answer}</p> : null}
            </div>
          ))}
        </div>
      </div>
    ) : (
      <div className="space-y-4">
        {mode === "respond" && pol ? (
          <div className="flex justify-center">
            <div
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                pol === "positif" ? "bg-green-50 text-green-700" : "bg-red-50 text-brand-danger"
              }`}
            >
              Answer in the {pol} form
            </div>
          </div>
        ) : null}

        <div className="flex gap-2">
          <input
            ref={inputRef}
            className={feedbackInputClass}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter" && !result && !loading) submit();
              if (e.key === "Enter" && result) next();
            }}
            placeholder={mode === "fill" ? "De... / A... / Du..." : mode === "transform" ? "Rewrite the sentence..." : "Your answer..."}
            disabled={!!result || loading}
            autoComplete="on"
            autoCorrect="on"
            autoCapitalize="sentences"
            spellCheck={true}
            lang="fr"
          />
          {voiceOk && !result ? (
            <button
              type="button"
              className={`rounded-xl px-4 text-sm font-medium text-white transition ${
                listening ? "bg-brand-danger" : "bg-brand-secondary"
              }`}
              onClick={() => toggleMic()}
            >
              {listening ? "Stop" : "Mic"}
            </button>
          ) : null}
        </div>

        {!result ? (
          <div className="space-y-3">
            <button
              type="button"
              className="text-sm font-medium text-brand-primary underline underline-offset-4"
              onClick={() => setShowChars(c => !c)}
            >
              {showChars ? "Hide accents" : "Show accents"}
            </button>
            {showChars ? (
              <div className="flex flex-wrap justify-center gap-2 rounded-2xl bg-brand-canvas p-3">
                {FRENCH_CHARS.map(ch => (
                  <button
                    key={ch}
                    type="button"
                    className="h-10 min-w-10 rounded-lg border border-brand-primary/15 bg-white px-3 font-medium text-brand-text transition hover:border-brand-primary/40"
                    onClick={() => insertChar(ch)}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    );

  return (
    <PracticeShell>
      <ProgressHeader
        progress={progress}
        current={idx + 1}
        total={questions.length}
        level={level}
        modeTitle={modeTitle}
        hearts={hearts}
        streak={streak}
        onBack={() => {
          setLevel(null);
          setMode(null);
        }}
      />

      <QuestionCard
        instruction={instruction}
        label={label}
        question={question}
        inputContent={inputContent}
        submitLabel={loading ? "Checking..." : "Submit"}
        onSubmit={submit}
        loading={loading}
        actionHidden={!!result}
      />

      {result ? <FeedbackCard result={result} verdict={getVerdictMeta(result.verdict)} mode={mode} question={q} polarity={pol} /> : null}

      {result ? (
        <button
          type="button"
          onClick={next}
          className="w-full rounded-xl bg-brand-primary px-4 py-3 text-base font-medium text-white transition hover:bg-[#4d31ad]"
        >
          {idx + 1 >= questions.length ? "See results" : "Next question"}
        </button>
      ) : null}

      <div className="flex justify-center gap-4 text-sm font-medium text-brand-muted">
        <span className="text-brand-success">Correct: {score.perfect}</span>
        <span className="text-amber-600">Close: {score.ok}</span>
        <span className="text-brand-danger">Review: {score.wrong}</span>
      </div>
    </PracticeShell>
  );
}




