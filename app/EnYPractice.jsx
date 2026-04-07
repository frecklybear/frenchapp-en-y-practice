import { useState, useEffect, useRef } from "react";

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
    { sentence: "___, j'en ai besoin.", pronoun: "en", verb: "avoir besoin de", examples: ["Du temps", "D'aide", "De repos", "D'argent"] },
    { sentence: "___, j'y vais demain.", pronoun: "y", verb: "aller à", examples: ["Au bureau", "À la banque", "À Paris", "Au supermarché"] },
    { sentence: "___, j'en mange tous les jours.", pronoun: "en", verb: "manger + partitif", examples: ["Du pain", "Du riz", "Des fruits", "Du fromage"] },
    { sentence: "___, j'y habite depuis deux ans.", pronoun: "y", verb: "habiter à", examples: ["À Paris", "À Lyon", "En France", "À Marseille"] },
    { sentence: "___, j'en bois le matin.", pronoun: "en", verb: "boire + partitif", examples: ["Du café", "Du thé", "Du jus d'orange", "De l'eau"] },
    { sentence: "___, j'y retourne cet été.", pronoun: "y", verb: "retourner à/en", examples: ["En Italie", "Au Japon", "À Singapour", "En Espagne"] },
    { sentence: "___, j'en veux bien.", pronoun: "en", verb: "vouloir + partitif", examples: ["Du gâteau", "De la soupe", "Du vin", "Des frites"] },
    { sentence: "___, j'y reste ce soir.", pronoun: "y", verb: "rester à", examples: ["À la maison", "Au bureau", "À l'hôtel", "Chez moi"] },
    { sentence: "___, j'en achète chaque semaine.", pronoun: "en", verb: "acheter + partitif", examples: ["Des légumes", "Du pain", "Des fleurs", "Du chocolat"] },
    { sentence: "___, j'y suis allé hier.", pronoun: "y", verb: "aller à (passé composé)", examples: ["Au cinéma", "À la poste", "Au marché", "À la pharmacie"] },
  ],
  "B1": [
    { sentence: "___, je m'en souviens.", pronoun: "en", verb: "se souvenir de", examples: ["De cette soirée", "De son nom", "De ce film", "De notre conversation"] },
    { sentence: "___, je m'en occupe.", pronoun: "en", verb: "s'occuper de", examples: ["De la réservation", "Du dossier", "De la commande", "Des enfants"] },
    { sentence: "___, je m'en excuse.", pronoun: "en", verb: "s'excuser de", examples: ["De mon retard", "De cette erreur", "De mon absence", "De ce malentendu"] },
    { sentence: "___, j'y pense souvent.", pronoun: "y", verb: "penser à", examples: ["À mon avenir", "À ce projet", "À mes vacances", "À cette idée"] },
    { sentence: "___, je m'y intéresse beaucoup.", pronoun: "y", verb: "s'intéresser à", examples: ["À la politique", "À l'art", "À la cuisine", "À l'intelligence artificielle"] },
    { sentence: "___, j'en ai envie.", pronoun: "en", verb: "avoir envie de", examples: ["De voyager", "De dormir", "D'un café", "De changer de travail"] },
    { sentence: "___, j'y ai réfléchi.", pronoun: "y", verb: "réfléchir à", examples: ["À ta proposition", "À cette offre", "À notre plan", "À ce problème"] },
    { sentence: "___, j'en ai marre.", pronoun: "en", verb: "en avoir marre de", examples: ["De ce travail", "De la pluie", "D'attendre", "De cette situation"] },
    { sentence: "___, je m'y suis habitué.", pronoun: "y", verb: "s'habituer à", examples: ["À la vie parisienne", "Au froid", "Au décalage horaire", "À ce rythme"] },
    { sentence: "___, j'en ai parlé au patron.", pronoun: "en", verb: "parler de", examples: ["De mon projet", "De cette idée", "Du budget", "De ma promotion"] },
  ],
  "B2": [
    { sentence: "___, je m'en méfie.", pronoun: "en", verb: "se méfier de", examples: ["De cette offre", "De ses promesses", "De ce type", "Des apparences"] },
    { sentence: "___, ils s'en sont rendu compte trop tard.", pronoun: "en", verb: "se rendre compte de", examples: ["De l'erreur", "Du problème", "De la fraude", "De son absence"] },
    { sentence: "___, elle s'y attend depuis longtemps.", pronoun: "y", verb: "s'attendre à", examples: ["À une promotion", "À un refus", "À ce changement", "À des difficultés"] },
    { sentence: "___, j'y tiens énormément.", pronoun: "y", verb: "tenir à", examples: ["À ce poste", "À cette montre", "À notre amitié", "À ma liberté"] },
    { sentence: "___, il faut que je m'en débarrasse.", pronoun: "en", verb: "se débarrasser de", examples: ["De ces vieilles affaires", "De cette habitude", "De ce meuble", "De ces documents"] },
    { sentence: "___, je ne m'y attendais pas.", pronoun: "y", verb: "s'attendre à", examples: ["À cette réaction", "À ce résultat", "À son départ", "À une telle réponse"] },
    { sentence: "___, ils s'en sont plaints.", pronoun: "en", verb: "se plaindre de", examples: ["De la nourriture", "Du bruit", "Du service", "Des conditions de travail"] },
    { sentence: "___, je m'y étais préparé.", pronoun: "y", verb: "se préparer à", examples: ["À cet examen", "À cette réunion", "Au pire", "À un long voyage"] },
    { sentence: "___, on ne s'en lasse jamais.", pronoun: "en", verb: "se lasser de", examples: ["De cette musique", "De ce paysage", "De ses histoires", "De la bonne cuisine"] },
    { sentence: "___, je ne m'y oppose pas.", pronoun: "y", verb: "s'opposer à", examples: ["À cette décision", "À ce changement", "À sa demande", "À cette réforme"] },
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
// MODE 4: STORY — read paragraph, identify what en/y replaces
// ═══════════════════════════════════════════
const STORY_BANK = {
  "A1-A2": [
    {
      title: "Le matin de Sophie",
      text: "Sophie sort de la boulangerie. Elle (1) EN revient avec deux croissants. Elle mange un croissant dans la rue, elle (2) EN mange un autre chez elle. Ensuite elle va au bureau. Elle (3) Y arrive à 9h.",
      questions: [
        { num: 1, marked: "EN", answer: "de la boulangerie", verb: "revenir de" },
        { num: 2, marked: "EN", answer: "un croissant / des croissants", verb: "manger + partitif" },
        { num: 3, marked: "Y", answer: "au bureau", verb: "arriver à" },
      ]
    },
    {
      title: "Les courses de Paul",
      text: "Paul va au supermarché. Il (1) Y va tous les samedis. Il achète des fruits et il (2) EN prend beaucoup. En rentrant, il passe devant la pharmacie mais il n'(3) Y entre pas.",
      questions: [
        { num: 1, marked: "Y", answer: "au supermarché", verb: "aller à" },
        { num: 2, marked: "EN", answer: "des fruits", verb: "prendre + partitif" },
        { num: 3, marked: "Y", answer: "à la pharmacie / dans la pharmacie", verb: "entrer dans/à" },
      ]
    },
    {
      title: "Le weekend de Léa",
      text: "Léa part de Marseille vendredi soir. Elle (1) EN part à 18h. Elle va chez ses parents à Lyon. Elle (2) Y reste tout le weekend. Le dimanche, elle fait du gâteau et elle (3) EN donne à ses voisins.",
      questions: [
        { num: 1, marked: "EN", answer: "de Marseille", verb: "partir de" },
        { num: 2, marked: "Y", answer: "chez ses parents à Lyon", verb: "rester à" },
        { num: 3, marked: "EN", answer: "du gâteau", verb: "donner + partitif" },
      ]
    },
  ],
  "B1": [
    {
      title: "Le retour de Marc",
      text: "Marc arrive tout juste de la gare. Il (1) EN revient avec trois grosses valises. Il est épuisé car il a dû porter ses bagages tout seul, mais il ne s'(2) EN plaint pas. En ouvrant son courrier, il voit une lettre de son patron. Il (3) EN avait presque oublié l'existence. Elle mentionne un nouveau projet à Londres. Marc (4) EN rêve depuis des mois ! Il doit maintenant appeler sa collègue Julie, car c'est elle qui s'(5) EN occupe en son absence. Il est impatient de savoir si elle (6) EN a déjà discuté avec la direction.",
      questions: [
        { num: 1, marked: "EN", answer: "de la gare", verb: "revenir de" },
        { num: 2, marked: "EN", answer: "de porter ses bagages / de la situation", verb: "se plaindre de" },
        { num: 3, marked: "EN", answer: "de la lettre / de son existence", verb: "oublier l'existence de" },
        { num: 4, marked: "EN", answer: "du projet à Londres / d'aller à Londres", verb: "rêver de" },
        { num: 5, marked: "EN", answer: "du projet / du travail de Marc", verb: "s'occuper de" },
        { num: 6, marked: "EN", answer: "du projet", verb: "discuter de" },
      ]
    },
    {
      title: "La journée d'Amélie",
      text: "Amélie pense à son entretien d'embauche. Elle (1) Y pense depuis ce matin. Sa mère lui a donné des conseils et elle s'(2) EN souvient très bien. Elle arrive au bureau de recrutement. Elle (3) Y entre avec confiance. Le recruteur parle du poste à pourvoir. Amélie s'(4) Y intéresse beaucoup. À la fin, il lui propose un deuxième entretien. Elle (5) EN est ravie !",
      questions: [
        { num: 1, marked: "Y", answer: "à son entretien d'embauche", verb: "penser à" },
        { num: 2, marked: "EN", answer: "des conseils de sa mère", verb: "se souvenir de" },
        { num: 3, marked: "Y", answer: "au bureau de recrutement", verb: "entrer dans/à" },
        { num: 4, marked: "Y", answer: "au poste à pourvoir", verb: "s'intéresser à" },
        { num: 5, marked: "EN", answer: "du deuxième entretien / de la proposition", verb: "être ravi de" },
      ]
    },
  ],
  "B2": [
    {
      title: "Le projet de Thomas",
      text: "Thomas s'est lancé dans un projet ambitieux. Il s'(1) Y est préparé pendant des mois. Ses collègues se sont moqués de son idée, mais il ne s'(2) EN est pas soucié. Le directeur s'(3) Y est opposé au début, mais Thomas a insisté. Il s'est rendu compte des risques et il s'(4) EN est accommodé. Finalement, le projet a réussi. Tout le monde s'(5) EN souviendra longtemps. Thomas s'(6) Y attendait, mais la satisfaction n'en est pas moins grande.",
      questions: [
        { num: 1, marked: "Y", answer: "au projet / à ce projet ambitieux", verb: "se préparer à" },
        { num: 2, marked: "EN", answer: "des moqueries / du fait que ses collègues se sont moqués", verb: "se soucier de" },
        { num: 3, marked: "Y", answer: "au projet", verb: "s'opposer à" },
        { num: 4, marked: "EN", answer: "des risques", verb: "s'accommoder de" },
        { num: 5, marked: "EN", answer: "du projet / de cette réussite", verb: "se souvenir de" },
        { num: 6, marked: "Y", answer: "à la réussite / au succès", verb: "s'attendre à" },
      ]
    },
    {
      title: "L'expatriation de Claire",
      text: "Claire a quitté la France il y a trois ans. Elle (1) EN est partie sans hésiter. Elle s'est installée à Séoul et elle s'(2) Y est vite habituée. Au début, ses amis lui manquaient. Elle s'(3) EN plaignait souvent au téléphone. Mais elle s'est rendu compte de sa chance et elle s'(4) EN est réjouie. Maintenant, elle tient à cette vie qu'elle s'est construite. Elle (5) Y tient plus que tout. Si on lui proposait de rentrer, elle ne s'(6) Y résoudrait pas facilement.",
      questions: [
        { num: 1, marked: "EN", answer: "de France", verb: "partir de" },
        { num: 2, marked: "Y", answer: "à Séoul / à la vie à Séoul", verb: "s'habituer à" },
        { num: 3, marked: "EN", answer: "du manque de ses amis / de la situation", verb: "se plaindre de" },
        { num: 4, marked: "EN", answer: "de sa chance", verb: "se réjouir de" },
        { num: 5, marked: "Y", answer: "à cette vie", verb: "tenir à" },
        { num: 6, marked: "Y", answer: "à rentrer / au retour", verb: "se résoudre à" },
      ]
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

const AI_STORY = `You are a strict but encouraging French grammar teacher. The student reads a story with numbered en/y markers and must identify what each pronoun replaces.
Respond ONLY with JSON — no markdown, no backticks:
{"verdict":"perfect"|"acceptable"|"wrong","feedback_fr":"1-2 sentences FR","feedback_en":"2-3 sentences EN","corrections":["..."]}
Be flexible with wording but the core referent must be correct. For each wrong answer, name the verb and its preposition to explain why en or y was used.`;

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

  function hasPronouns(text) {
    const n = norm(text);
    return { en: /\ben\b/.test(n), y: /\by\b/.test(n) };
  }

  function needsPronouns(ref) {
    return hasPronouns(ref);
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

    // Right pronoun, check similarity
    const sim = similarity(userAns, ref);
    const enYOk = (refP.en ? userP.en : true) && (refP.y ? userP.y : true);

    if (sim >= 0.7 && enYOk) {
      return { verdict: "perfect", native_would_understand: true, en_y_correct: true,
        feedback_fr: "Très bien ! La réponse est correcte.",
        feedback_en: "Correct! Right pronoun and structure.",
        corrections: [], corrected_sentence: userAns, ref };
    }
    if (sim >= 0.45 && enYOk) {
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
    let correct = 0;
    const corrections = [];
    q.questions.forEach(sq => {
      const userA = norm(storyAnswers[sq.num] || "");
      const expected = sq.answer.split("/").map(a => norm(a.trim()));
      const match = expected.some(exp => {
        const sim = similarity(userA, exp);
        // also check if key words overlap
        const keyWords = exp.split(" ").filter(w => w.length > 2);
        const hasKeys = keyWords.some(kw => userA.includes(kw));
        return sim >= 0.5 || hasKeys;
      });
      if (match) correct++;
      else corrections.push(`(${sq.num}) Attendu : ${sq.answer} (${sq.verb})`);
    });

    const ratio = correct / q.questions.length;
    if (ratio === 1) {
      return { verdict: "perfect", feedback_fr: "Parfait ! Tu as identifié tous les compléments.", feedback_en: "You correctly identified all complements.", corrections: [], details: q.questions };
    }
    if (ratio >= 0.6) {
      return { verdict: "acceptable", feedback_fr: `${correct}/${q.questions.length} corrects. Vérifie les autres.`, feedback_en: `${correct}/${q.questions.length} correct. Check the others.`, corrections, details: q.questions };
    }
    return { verdict: "wrong", feedback_fr: `Seulement ${correct}/${q.questions.length} corrects. Relis le texte attentivement.`, feedback_en: `Only ${correct}/${q.questions.length} correct. Re-read the text carefully.`, corrections, details: q.questions };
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
      const unanswered = q.questions.filter(sq => !storyAnswers[sq.num]?.trim());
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
        const answersStr = q.questions.map(sq => `(${sq.num}) Student: "${storyAnswers[sq.num] || ""}" / Expected: "${sq.answer}" / Verb: ${sq.verb}`).join("\n");
        parsed = await callAI(AI_STORY, `Story: "${q.text}"\n\nAnswers:\n${answersStr}`);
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
      }
      parsed.isOffline = true;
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
    perfect: { c: "#0a5c2f", bg: "#d4edda", label: "Parfait" },
    acceptable: { c: "#8a4500", bg: "#ffecd2", label: "Compris, mais..." },
    minor_errors: { c: "#6b5900", bg: "#fff3cd", label: "Quelques erreurs" },
    wrong_pronoun: { c: "#9a0007", bg: "#f8d7da", label: "Mauvais pronom" },
    wrong_preposition: { c: "#9a0007", bg: "#f8d7da", label: "Mauvaise preposition" },
    wrong: { c: "#9a0007", bg: "#f8d7da", label: "A revoir" },
  };

  const MODES_CONFIG = [
    { id: "respond", title: "Répondre", desc: "Answer with en/y" },
    { id: "fill", title: "Compléter", desc: "Fill the blank" },
    { id: "transform", title: "Transformer", desc: "Rewrite sentence" },
    { id: "story", title: "Histoire", desc: "Read & identify" },
  ];

  // ── HOME ──
  if (!level) {
    const xpPct = Math.min(100, Math.round((todayXP / DAILY_XP_GOAL) * 100));
    const nextMode = ["respond", "fill", "transform", "story"][sessionsToday % 4];
    const nextLevel = LEVELS[Math.min(sessionsToday % 3, LEVELS.length - 1)];
    const nextModeTitle = MODES_CONFIG.find(m => m.id === nextMode)?.title;

    return (
      <div style={S.wrap}>
        {/* Daily stats bar */}
        <div style={S.dailyBar}>
          <div style={S.dailyStat}>
            <div style={S.dailyNum}>{dailyStreak}</div>
            <div style={S.dailyLabel}>day streak</div>
          </div>
          <div style={S.dailyStat}>
            <div style={S.dailyNum}>{totalXP}</div>
            <div style={S.dailyLabel}>total XP</div>
          </div>
          <div style={S.dailyStat}>
            <div style={{ ...S.dailyNum, color: hearts <= 1 ? "#9a0007" : "#111" }}>{hearts}</div>
            <div style={S.dailyLabel}>hearts</div>
          </div>
        </div>

        {/* XP progress toward daily goal */}
        <div style={S.xpSection}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={S.xpLabel}>Today's goal</span>
            <span style={S.xpLabel}>{todayXP} / {DAILY_XP_GOAL} XP</span>
          </div>
          <div style={S.xpBar}>
            <div style={{ ...S.xpFill, width: `${xpPct}%`, background: dailyGoalMet ? "#0a5c2f" : "#0f2b4a" }} />
          </div>
          {dailyGoalMet && <div style={S.goalDone}>Daily goal reached! Keep going for bonus XP.</div>}
        </div>

        {/* Daily practice CTA — the big button */}
        {!dailyGoalMet && (
          <button style={S.dailyCTA} onClick={() => start(nextLevel, nextMode)}>
            <div style={S.ctaTitle}>Start today's practice</div>
            <div style={S.ctaDesc}>{nextLevel} — {nextModeTitle}</div>
          </button>
        )}
        {dailyGoalMet && (
          <button style={{ ...S.dailyCTA, background: "#0a5c2f" }} onClick={() => start(nextLevel, nextMode)}>
            <div style={S.ctaTitle}>Keep practicing</div>
            <div style={S.ctaDesc}>{nextLevel} — {nextModeTitle}</div>
          </button>
        )}

        {/* Hearts warning */}
        {hearts <= 1 && hearts > 0 && (
          <div style={S.heartsWarn}>Last heart! Get this next session right or wait until tomorrow to refill.</div>
        )}
        {hearts <= 0 && (
          <div style={S.heartsOut}>No hearts left. Come back tomorrow for a fresh start. Hearts refill daily.</div>
        )}

        {/* Choose your own */}
        <div style={{ ...S.sectionLabel, marginTop: 20 }}>Or choose a specific exercise</div>
        <div style={S.stack}>
          {LEVELS.map((l) => (
            <div key={l} style={S.levelRow}>
              <div style={S.levelHeader}>
                <span style={S.lName}>{l}</span>
              </div>
              <div style={S.modeGrid}>
                {MODES_CONFIG.map(m => (
                  <button key={m.id} style={{ ...S.modeBtn, opacity: hearts <= 0 ? 0.4 : 1 }} onClick={() => hearts > 0 && start(l, m.id)} disabled={hearts <= 0}>
                    <div style={S.modeBtnTitle}>{m.title}</div>
                    <div style={S.modeBtnDesc}>{m.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── RESULTS ──
  if (done) {
    const pct = score.total > 0 ? Math.round((score.perfect / score.total) * 100) : 0;
    const sessionXP = score.perfect * XP_PERFECT + score.ok * XP_OK + score.wrong * XP_WRONG;
    const xpPct = Math.min(100, Math.round((todayXP / DAILY_XP_GOAL) * 100));
    const outOfHearts = hearts <= 0;

    return (
      <div style={S.wrap}>
        {/* Session XP earned */}
        <div style={S.hero}>
          <div style={{ fontSize: 48, fontWeight: 700, color: pct >= 70 ? "#0a5c2f" : pct >= 40 ? "#8a4500" : "#9a0007", fontFamily: "Georgia, serif" }}>
            +{sessionXP} XP
          </div>
          <h1 style={{ ...S.h1, fontSize: 24, marginTop: 8 }}>
            {pct >= 80 ? "Excellent session!" : pct >= 50 ? "Good effort!" : "Keep practicing!"}
          </h1>
          <p style={{ ...S.sub, fontSize: 14, marginTop: 4 }}>{level} — {MODES_CONFIG.find(m => m.id === mode)?.title}</p>
        </div>

        {/* Score breakdown */}
        <div style={S.row3}>
          <div style={{ ...S.sBox, background: "#d4edda" }}><div style={S.sN}>{score.perfect}</div><div style={S.sL}>Parfait</div></div>
          <div style={{ ...S.sBox, background: "#ffecd2" }}><div style={S.sN}>{score.ok}</div><div style={S.sL}>Presque</div></div>
          <div style={{ ...S.sBox, background: "#f8d7da" }}><div style={S.sN}>{score.wrong}</div><div style={S.sL}>A revoir</div></div>
        </div>

        {/* Daily progress */}
        <div style={S.xpSection}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={S.xpLabel}>Daily goal</span>
            <span style={S.xpLabel}>{todayXP} / {DAILY_XP_GOAL} XP</span>
          </div>
          <div style={S.xpBar}>
            <div style={{ ...S.xpFill, width: `${xpPct}%`, background: dailyGoalMet ? "#0a5c2f" : "#0f2b4a" }} />
          </div>
          {dailyGoalMet && <div style={S.goalDone}>Daily goal reached!</div>}
        </div>

        {/* Streak + hearts */}
        <div style={{ ...S.dailyBar, marginBottom: 16 }}>
          <div style={S.dailyStat}>
            <div style={S.dailyNum}>{dailyStreak}</div>
            <div style={S.dailyLabel}>day streak</div>
          </div>
          <div style={S.dailyStat}>
            <div style={{ ...S.dailyNum, color: hearts <= 1 ? "#9a0007" : "#111" }}>{hearts}</div>
            <div style={S.dailyLabel}>hearts left</div>
          </div>
        </div>

        {/* Out of hearts */}
        {outOfHearts && (
          <div style={S.heartsOut}>No hearts left today. Come back tomorrow!</div>
        )}

        {/* CTAs */}
        {!dailyGoalMet && !outOfHearts && (
          <button style={S.dailyCTA} onClick={() => start(level, mode)}>
            <div style={S.ctaTitle}>{DAILY_XP_GOAL - todayXP} XP to daily goal</div>
            <div style={S.ctaDesc}>Keep going — one more session</div>
          </button>
        )}
        {dailyGoalMet && !outOfHearts && (
          <button style={{ ...S.dailyCTA, background: "#0a5c2f" }} onClick={() => start(level, mode)}>
            <div style={S.ctaTitle}>Practice more</div>
            <div style={S.ctaDesc}>Every session makes you faster</div>
          </button>
        )}
        <button style={S.btn2} onClick={() => { setLevel(null); setMode(null); }}>Back to menu</button>
      </div>
    );
  }

  // ── QUESTION ──
  const v = result ? (VS[result.verdict] || VS.wrong) : null;
  const modeTitle = MODES_CONFIG.find(m => m.id === mode)?.title;

  return (
    <div style={S.wrap}>
      <div style={S.top}>
        <button style={S.back} onClick={() => { setLevel(null); setMode(null); }}>Back</button>
        <div style={S.topR}>
          <span style={S.tag}>{level}</span>
          <span style={S.modeTagH}>{modeTitle}</span>
          <span style={S.cnt}>{idx + 1}/{questions.length}</span>
          <span style={{ ...S.cnt, color: hearts <= 1 ? "#9a0007" : "#666" }}>Hearts: {hearts}</span>
        </div>
      </div>

      {streak >= 2 && <div style={S.streakBar}>{streak} correct in a row</div>}
      <div style={S.progBar}><div style={{ ...S.progFill, width: `${((idx + (result ? 1 : 0)) / questions.length) * 100}%` }} /></div>

      {/* MODE-SPECIFIC CONTENT */}

      {/* RESPOND */}
      {mode === "respond" && (
        <>
          <div style={{ marginBottom: 12 }}>
            <div style={{ ...S.polTag, background: pol === "positif" ? "#e8f5e9" : "#ffebee", color: pol === "positif" ? "#2e7d32" : "#c62828" }}>
              Réponds au {pol}
            </div>
          </div>
          <div style={S.qBox}>
            <div style={S.qLbl}>Question</div>
            <div style={S.qTxt}>{q.prompt}</div>
          </div>
        </>
      )}

      {/* FILL */}
      {mode === "fill" && (
        <>
          <div style={{ marginBottom: 12 }}>
            <div style={{ ...S.polTag, background: "#eef2f7", color: "#1a3a5c" }}>Complète avec un nom ou une action</div>
          </div>
          <div style={S.qBox}>
            <div style={S.qLbl}>Complète</div>
            <div style={S.qTxt}>{q.sentence}</div>
          </div>
        </>
      )}

      {/* TRANSFORM */}
      {mode === "transform" && (
        <>
          <div style={{ marginBottom: 12 }}>
            <div style={{ ...S.polTag, background: "#eef2f7", color: "#1a3a5c" }}>Réécris avec en ou y</div>
          </div>
          <div style={S.qBox}>
            <div style={S.qLbl}>Transforme</div>
            <div style={S.qTxt}>{q.original}</div>
          </div>
        </>
      )}

      {/* STORY */}
      {mode === "story" && (
        <>
          <div style={S.qBox}>
            <div style={S.qLbl}>{q.title}</div>
            <div style={{ fontSize: 16, lineHeight: 1.6, fontWeight: 400 }}>
              {q.text.split(/\((\d+)\)\s*(EN|Y)/g).map((part, i) => {
                if (/^\d+$/.test(part)) return null;
                if (part === "EN" || part === "Y") {
                  const num = q.text.split(/\((\d+)\)\s*(EN|Y)/g)[i - 1];
                  return <span key={i} style={{ background: "#ffebee", color: "#c62828", fontWeight: 700, padding: "1px 4px", borderRadius: 3 }}>({num}) {part}</span>;
                }
                return <span key={i}>{part}</span>;
              })}
            </div>
          </div>
          <div style={S.qLbl}>Que remplace chaque EN/Y ?</div>
          {q.questions.map(sq => (
            <div key={sq.num} style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1a3a5c", marginBottom: 3 }}>({sq.num}) {sq.marked} →</div>
              <div style={S.inRow}>
                <input
                  style={{ ...S.inp, borderColor: result ? (v?.c || "#ccc") : "#ccc", background: result ? (v?.bg || "#fff") : "#fff" }}
                  value={storyAnswers[sq.num] || ""}
                  onChange={e => setStoryAnswers(prev => ({ ...prev, [sq.num]: e.target.value }))}
                  placeholder="Que remplace-t-il ?"
                  disabled={!!result || loading}
                  autoComplete="on" autoCorrect="on" autoCapitalize="sentences" spellCheck={true} lang="fr"
                />
                {voiceOk && !result && (
                  <button style={{ ...S.mic, background: listening && activeStoryInput === sq.num ? "#c62828" : "#1a3a5c" }} onClick={() => toggleMic(sq.num)}>
                    {listening && activeStoryInput === sq.num ? "Stop" : "Mic"}
                  </button>
                )}
              </div>
              {result && (
                <div style={{ fontSize: 12, color: "#555", fontStyle: "italic", marginTop: 2 }}>
                  → {sq.answer} ({sq.verb})
                </div>
              )}
            </div>
          ))}
        </>
      )}

      {/* INPUT for non-story modes */}
      {mode !== "story" && (
        <>
          <div style={S.inRow}>
            <input
              ref={inputRef}
              style={{ ...S.inp, borderColor: v ? v.c : "#ccc", background: v ? v.bg : "#fff" }}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !result && !loading) submit(); if (e.key === "Enter" && result) next(); }}
              placeholder={mode === "fill" ? "De... / À... / Du..." : mode === "transform" ? "Réécris la phrase..." : "Ta réponse..."}
              disabled={!!result || loading}
              autoComplete="on" autoCorrect="on" autoCapitalize="sentences" spellCheck={true} lang="fr"
            />
            {voiceOk && !result && (
              <button style={{ ...S.mic, background: listening ? "#c62828" : "#1a3a5c" }} onClick={() => toggleMic()}>
                {listening ? "Stop" : "Mic"}
              </button>
            )}
          </div>
          {!result && (
            <div style={{ marginBottom: 8 }}>
              <button style={S.chToggle} onClick={() => setShowChars(c => !c)}>{showChars ? "masquer ↑" : "àéç…"}</button>
              {showChars && (
                <div style={S.chBar}>
                  {FRENCH_CHARS.map(ch => (<button key={ch} style={S.chBtn} onClick={() => insertChar(ch)}>{ch}</button>))}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* SUBMIT */}
      {!result && (
        <button style={{ ...S.btn1, opacity: loading ? 0.5 : 1 }} onClick={submit} disabled={loading}>
          {loading ? "Évaluation…" : "Vérifier"}
        </button>
      )}

      {/* RESULT CARD */}
      {result && v && (
        <div style={{ ...S.resCard, background: v.bg, borderLeft: `4px solid ${v.c}` }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: v.c, marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>{v.label}</span>
            {result.xpEarned && <span style={{ fontSize: 14, color: "#0f2b4a" }}>+{result.xpEarned} XP</span>}
          </div>

          {mode === "respond" && (
            <div style={{ display: "flex", gap: 14, fontSize: 13, fontWeight: 600, marginBottom: 10 }}>
              <span style={{ color: result.en_y_correct ? "#0a5c2f" : "#9a0007" }}>{result.en_y_correct ? "OUI" : "NON"} en/y</span>
              <span style={{ color: result.native_would_understand ? "#0a5c2f" : "#9a0007" }}>{result.native_would_understand ? "OUI" : "NON"} comprehensible</span>
            </div>
          )}
          {mode === "transform" && result.en_y_correct !== undefined && (
            <div style={{ display: "flex", gap: 14, fontSize: 13, fontWeight: 600, marginBottom: 10 }}>
              <span style={{ color: result.en_y_correct ? "#0a5c2f" : "#9a0007" }}>{result.en_y_correct ? "OUI" : "NON"} en/y</span>
              <span style={{ color: result.native_would_understand ? "#0a5c2f" : "#9a0007" }}>{result.native_would_understand ? "OUI" : "NON"} comprehensible</span>
            </div>
          )}
          {mode === "fill" && (
            <div style={{ display: "flex", gap: 14, fontSize: 13, fontWeight: 600, marginBottom: 10 }}>
              <span style={{ color: result.correct_preposition ? "#0a5c2f" : "#9a0007" }}>{result.correct_preposition ? "OUI" : "NON"} preposition</span>
              <span style={{ color: result.native_would_understand ? "#0a5c2f" : "#9a0007" }}>{result.native_would_understand ? "OUI" : "NON"} comprehensible</span>
            </div>
          )}

          {/* Concept shown after answering */}
          {mode === "respond" && <div style={{ ...S.cTag, marginBottom: 10 }}>{q.concept}</div>}
          {mode === "fill" && <div style={{ ...S.cTag, marginBottom: 10 }}>{q.pronoun} = {q.verb}</div>}
          {mode === "transform" && <div style={{ ...S.cTag, marginBottom: 10 }}>{q.pronoun} — {q.verb}</div>}

          {/* English translation */}
          {mode === "respond" && q.promptEn && (
            <div style={S.enBox}>
              <div style={S.enLabel}>English</div>
              <div>Q: {q.promptEn}</div>
              <div>A: {pol === "positif" ? (q.posEn || "") : (q.negEn || "")}</div>
            </div>
          )}
          {mode === "transform" && q.originalEn && (
            <div style={S.enBox}>
              <div style={S.enLabel}>English</div>
              <div>Original: {q.originalEn}</div>
              <div>Answer: {q.answerEn}</div>
            </div>
          )}
          {mode === "fill" && q.sentenceEn && (
            <div style={S.enBox}>
              <div style={S.enLabel}>English</div>
              <div>{q.sentenceEn}</div>
            </div>
          )}

          {(mode === "respond" || mode === "transform") && result.corrected_sentence && result.verdict !== "perfect" && (
            <div style={S.corrBox}><strong>Correction :</strong> {result.corrected_sentence}</div>
          )}
          {(mode === "respond" || mode === "transform") && result.ref && (
            <div style={S.refLine}><strong>Modèle :</strong> {result.ref}</div>
          )}
          {mode === "fill" && result.examples && (
            <div style={S.refLine}><strong>Exemples :</strong> {result.examples.join(" · ")}</div>
          )}

          {result.feedback_fr && <div style={{ fontSize: 14, marginBottom: 4, lineHeight: 1.4 }}>{result.feedback_fr}</div>}
          {result.feedback_en && <div style={{ fontSize: 13, color: "#555", marginBottom: 6, lineHeight: 1.4 }}>{result.feedback_en}</div>}

          {result.corrections?.length > 0 && (
            <div style={{ borderTop: "1px solid rgba(0,0,0,0.08)", paddingTop: 8, marginTop: 4 }}>
              {result.corrections.map((c, i) => (<div key={i} style={{ fontSize: 13, color: "#444", lineHeight: 1.5, marginBottom: 2 }}>→ {c}</div>))}
            </div>
          )}

          {result.isOffline && (
            <div style={S.offlineNotice}>
              <div style={{ fontWeight: 700, marginBottom: 3 }}>Offline mode</div>
              <div>Checking structure only (pronoun, preposition, word match). Not checking if your sentence makes sense in context. Connect API for full AI evaluation.</div>
            </div>
          )}
        </div>
      )}

      {result && <button style={S.btn1} onClick={next}>{idx + 1 >= questions.length ? "Voir les résultats" : "Suivante →"}</button>}

      <div style={S.foot}>
        <span style={{ color: "#0a5c2f" }}>Correct: {score.perfect}</span>
        <span style={{ color: "#8a4500" }}>Presque: {score.ok}</span>
        <span style={{ color: "#9a0007" }}>Faux: {score.wrong}</span>
      </div>
    </div>
  );
}

const S = {
  wrap: { maxWidth: 520, margin: "0 auto", padding: "16px 16px 48px", fontFamily: "'Source Serif 4','Noto Serif',Georgia,serif", color: "#111", minHeight: "100vh", background: "#faf9f6" },
  hero: { textAlign: "center", padding: "28px 0 20px" },
  mark: { fontSize: 40, fontWeight: 700, letterSpacing: ".12em", color: "#0f2b4a", fontFamily: "'DM Serif Display',Georgia,serif", marginBottom: 4 },
  h1: { fontSize: 22, fontWeight: 400, margin: "4px 0 2px", color: "#111" },
  sub: { fontSize: 13, color: "#666", fontStyle: "italic", margin: 0 },
  stack: { display: "flex", flexDirection: "column", gap: 14, marginBottom: 18 },
  levelRow: { background: "#fff", border: "1.5px solid #d0cdc6", borderRadius: 10, padding: "12px 12px 10px" },
  levelHeader: { display: "flex", alignItems: "center", gap: 8, marginBottom: 8 },
  pips: { fontSize: 9, letterSpacing: 4, color: "#0f2b4a" },
  lName: { fontSize: 16, fontWeight: 700, color: "#0f2b4a" },
  modeGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 },
  modeBtn: { background: "#f0ede6", border: "1.5px solid #d0cdc6", borderRadius: 8, padding: "10px 6px", cursor: "pointer", fontFamily: "inherit", textAlign: "center" },
  modeBtnTitle: { fontSize: 14, fontWeight: 700, color: "#0f2b4a" },
  modeBtnDesc: { fontSize: 11, color: "#555" },
  top: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  back: { background: "none", border: "none", fontSize: 13, color: "#0f2b4a", cursor: "pointer", fontFamily: "inherit", padding: 0, fontWeight: 600 },
  topR: { display: "flex", alignItems: "center", gap: 6 },
  tag: { fontSize: 10, background: "#0f2b4a", color: "#fff", padding: "3px 9px", borderRadius: 10, fontWeight: 700 },
  modeTagH: { fontSize: 10, background: "#d0cdc6", color: "#333", padding: "3px 9px", borderRadius: 10, fontWeight: 700 },
  cnt: { fontSize: 13, color: "#666", fontWeight: 600, fontVariantNumeric: "tabular-nums" },
  streakBar: { textAlign: "center", fontSize: 14, padding: "3px 0", color: "#b33600", fontWeight: 700 },
  progBar: { height: 4, background: "#d0cdc6", borderRadius: 2, marginBottom: 12, overflow: "hidden" },
  progFill: { height: "100%", background: "#0f2b4a", borderRadius: 2, transition: "width .3s" },
  polTag: { display: "inline-block", fontSize: 14, fontWeight: 700, padding: "5px 14px", borderRadius: 16 },
  cTag: { display: "inline-block", fontSize: 11, background: "#d0cdc6", color: "#333", padding: "4px 10px", borderRadius: 10, fontWeight: 700, letterSpacing: ".03em", textTransform: "uppercase" },
  qBox: { background: "#fff", border: "1.5px solid #d0cdc6", borderRadius: 10, padding: "16px", marginBottom: 10 },
  qLbl: { fontSize: 11, color: "#666", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 5, fontWeight: 600 },
  qTxt: { fontSize: 19, lineHeight: 1.45, fontWeight: 600, color: "#111" },
  inRow: { display: "flex", gap: 6, marginBottom: 6 },
  inp: { flex: 1, fontSize: 16, padding: "12px", borderRadius: 8, border: "2px solid #999", fontFamily: "inherit", outline: "none", color: "#111" },
  mic: { width: 44, height: 44, borderRadius: 8, border: "none", color: "#fff", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  chToggle: { background: "none", border: "none", fontSize: 13, color: "#0f2b4a", cursor: "pointer", fontFamily: "inherit", padding: "2px 0", textDecoration: "underline", fontWeight: 600 },
  chBar: { display: "flex", flexWrap: "wrap", gap: 4, marginTop: 5, padding: "7px", background: "#e8e5de", borderRadius: 8 },
  chBtn: { width: 36, height: 36, borderRadius: 6, border: "1.5px solid #bbb", background: "#fff", fontSize: 16, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, color: "#111" },
  btn1: { width: "100%", fontSize: 15, padding: "13px", borderRadius: 8, border: "none", background: "#0f2b4a", color: "#fff", cursor: "pointer", fontFamily: "inherit", fontWeight: 700, marginBottom: 8 },
  btn2: { width: "100%", fontSize: 14, padding: "11px", borderRadius: 8, border: "2px solid #0f2b4a", background: "transparent", color: "#0f2b4a", cursor: "pointer", fontFamily: "inherit", fontWeight: 700 },
  resCard: { borderRadius: 8, padding: "14px 15px", marginBottom: 10 },
  corrBox: { fontSize: 15, marginBottom: 8, lineHeight: 1.4, padding: "8px 10px", background: "rgba(255,255,255,.7)", borderRadius: 6, color: "#111", fontWeight: 500 },
  refLine: { fontSize: 14, color: "#333", marginBottom: 8, lineHeight: 1.4, fontStyle: "italic" },
  enBox: { fontSize: 14, color: "#0f2b4a", background: "#dfe8f0", padding: "10px 12px", borderRadius: 6, marginBottom: 10, lineHeight: 1.5, fontWeight: 500 },
  enLabel: { fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: ".06em", color: "#555", marginBottom: 3 },
  row3: { display: "flex", gap: 10, marginBottom: 18 },
  sBox: { flex: 1, borderRadius: 10, padding: "13px 8px", textAlign: "center" },
  sN: { fontSize: 26, fontWeight: 700, color: "#111" },
  sL: { fontSize: 12, color: "#333", marginTop: 2, fontWeight: 600 },
  foot: { display: "flex", justifyContent: "center", gap: 18, padding: "14px 0", fontSize: 14, fontWeight: 700, fontVariantNumeric: "tabular-nums" },
  // Gamification styles
  dailyBar: { display: "flex", justifyContent: "space-around", padding: "16px 0", marginBottom: 8, borderBottom: "1.5px solid #e8e5de" },
  dailyStat: { textAlign: "center" },
  dailyNum: { fontSize: 28, fontWeight: 700, color: "#111", fontFamily: "Georgia, serif" },
  dailyLabel: { fontSize: 12, color: "#666", fontWeight: 600, marginTop: 2 },
  xpSection: { marginBottom: 16, padding: "0 4px" },
  xpLabel: { fontSize: 13, fontWeight: 700, color: "#333" },
  xpBar: { height: 10, background: "#e8e5de", borderRadius: 5, overflow: "hidden" },
  xpFill: { height: "100%", borderRadius: 5, transition: "width 0.5s ease" },
  goalDone: { fontSize: 14, fontWeight: 700, color: "#0a5c2f", textAlign: "center", marginTop: 8 },
  dailyCTA: { width: "100%", padding: "18px 16px", borderRadius: 12, border: "none", background: "#0f2b4a", color: "#fff", cursor: "pointer", fontFamily: "inherit", textAlign: "center", marginBottom: 12 },
  ctaTitle: { fontSize: 18, fontWeight: 700, marginBottom: 4 },
  ctaDesc: { fontSize: 13, opacity: 0.8 },
  heartsWarn: { fontSize: 14, color: "#8a4500", background: "#ffecd2", padding: "12px 14px", borderRadius: 8, marginBottom: 12, lineHeight: 1.4, fontWeight: 500 },
  heartsOut: { fontSize: 14, color: "#9a0007", background: "#f8d7da", padding: "12px 14px", borderRadius: 8, marginBottom: 12, lineHeight: 1.4, fontWeight: 500 },
  sectionLabel: { fontSize: 13, color: "#666", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".05em", marginBottom: 10 },
  offlineNotice: { fontSize: 12, color: "#666", background: "#f0ede6", padding: "10px 12px", borderRadius: 6, marginTop: 10, lineHeight: 1.5 },
};
