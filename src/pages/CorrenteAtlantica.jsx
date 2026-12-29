import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";

const slugify = (texto) =>
  texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const textos = [
  {
    titulo: "The Shade is the Memory of Light",
    genero: "Fluxo de inConsciência",
    data: "Novembro 2026",
    capa: "sombras.jpeg",
    paragrafos: [
      "I have spent my whole life following the light, although I have never once been able to catch it. Perhaps this is the greatest humiliation of my existence: that I have always arrived where it has already been, waking up every morning to a sky that doesn’t give a shit about anything. Beneath that enormous and indifferent brightness—which invades the rooms, crawls over the furniture, and touches the faces of those who are still asleep, only to depart without leaving so much as a recollection of its passage, everything else remains. I remain. I have always remained, attached to the things it abandons: to the walls, the corners, the bodies, the old pics whose faces have begun to disappear, and to the little cracks in the ceiling where darkness gathers like something patiently waiting to be recognized.",
      "You must understand: I am not darkness. Darkness recollects nothing of what it has swallowed. It is a huge and indifferent condition, no testimonies, no remorse, not even the decency of despair. I am something else. I am what happens when light encounters the world and finds out, maybe for the first time, that the light itself has no substance, that there are things that cannot be penetrated, things which resist, things that remain stubbornly present despite the infinite insistence of illumination. I am the evidence of that resistance. I am the shape of everything light could not possess.",
      "They have feared me, of course. Children have run from me across the walls of their bedrooms; old women have mistaken me for the silhouette of someone standing behind them; men have turned abruptly in empty corridors, convinced that something was following them. And I have watched all of them with a tenderness they would never have understood, because I knew what they did not: that their terror was already a form of recognition, that they were seeing, perhaps for the first time, the outline of their own solitude. I have accompanied them through their entire lives, from the first afternoon when a mother carried them into the sunlight to the last evening when someone closed the curtains beside their beds.",
      "There was once a man who sat alone beside a window every afternoon. He had a narrow face, a trembling mouth, and hands that seemed to have been made for holding something, or someone that no longer existed. He would sit there for hours, staring at the opposite wall, while the afternoon light slowly crossed the floor, touching his shoes, the legs of his chair, and the small table where an untouched glass of water gathered dust. I would stretch myself beside him, sometimes reaching his shoulder, sometimes disappearing beneath the furniture, depending on the hour. And I learned the rhythm of his breathing: the small interruptions that preceded his tears, the terrible effort with which he swallowed the words he would never say.",
      "He had lost someone. I do not know whom. Perhaps a wife, perhaps a child, perhaps the last person who had ever believed him to be good. But I knew that he was waiting for something, because waiting has a particular shape, and I have seen it on thousands of walls. It is a shape that does not move even when the body moves, a shape that remains seated long after the person has stood up and left the room. One afternoon, the man did not come back.",
      "Perhaps this is what memory is. Perhaps we are all merely shades cast by things that have already disappeared, the residual forms of encounters that cannot be repeated, and perhaps the dead are not those who have ceased to breathe, but those whose presence has ceased to interrupt the light. I have seen lovers embrace and then watched their bodies separate, leaving two distinct shapes upon the wall, two silhouettes that seemed to hesitate before withdrawing into the ordinary geometry of the room. I have seen children grow old, houses become ruins, cities disappear beneath the dust of their own ambitions. I have seen men kneel before altars and beg for forgiveness from a light that never answered them. I have seen the dying open their eyes toward the window, searching for something in the brightness, perhaps a sign, perhaps a face, perhaps the smallest assurance that their disappearance would be noticed.",
      "Perhaps this is what memory is. Perhaps we are all merely shades cast by things that have already disappeared, the residual forms of encounters that cannot be repeated. And perhaps the dead are not those who have ceased to breathe, but those whose presence has ceased to interrupt the light. I have seen lovers embrace and then watched their bodies separate, leaving two distinct shapes upon the wall, two silhouettes that seemed to hesitate before withdrawing into the ordinary geometry of the room. I have seen children grow old, houses become ruins, cities disappear beneath the dust of their own ambitions. I have seen men kneel before altars and beg for forgiveness from a light that never answered them. I have seen the dying open their eyes toward the window, searching for something in the brightness: perhaps a sign, perhaps a face, perhaps the smallest assurance that their disappearance would be noticed. But light doesn’t give a fuck. It comes, it touches, it departs.",
      "This is my punishment, if punishment is the appropriate word for a condition that has no judge and no possibility of appeal. I remember every body that has stood between the sun and the earth. I remember the trembling hands, the bent backs, the faces pressed against glass, the figures waiting at railway stations, the solitary silhouettes of those who believed that someone would eventually return. I remember the rooms in which people died, and the rooms in which they were born; and I remember that the same light entered both, with precisely the same indifference.",
      "Sometimes I wonder whether the light is afraid of me, whether it knows that I preserve what it destroys, that I am the archive of its unconscious cruelty, and that it cannot bear the sight of what remains after it has passed. As the afternoon collapses into evening and the room begins to fade into forgotten monuments, I find myself wishing I could tell the light that I forgive it, that I have followed it only because without its passing I would have no shape, no testimony, no existence at all; but forgiveness requires someone to hear it, and the light has never stopped long enough to listen. Soon it will vanish, taking the room and myself with it into indistinguishable dark, only to return tomorrow to restart the small, humiliating arrangements of human life without recollection or shame, and I will be there, waiting, for I am the shade, and the shade is the memory of light.",
    ],
  },
  {
    titulo: "The Best Version of Me",
    genero: "Poesia",
    data: "Outubro 2026",
    capa: "bestversion.JPG",
    poema: true,
    blocos: [
      { tipo: "h", texto: "I." },
      { tipo: "p", texto: "I was born beneath the illusion of matter, raised in the narcotic glow of “Purpose”. Fed on Myths of meaning, on lies with teeth and wings. On Hope dressed in rotting flesh. But I have puked the lie I have scrapped the smile off my face and found nothing beneath." },
      { tipo: "h", texto: "II." },
      { tipo: "p", texto: "There’s no higher self. There’s no calling, no core. Only the echo of causes colliding in dust, only hunger. Only Trauma pretending to be transcendence. I do not seek truth, i seek cessation." },
      { tipo: "h", texto: "III." },
      { tipo: "p", texto: "I am my own contradiction, a cadaver rehearsing animation. A scream echoing in a different chamber. I do not need peace, i don’t want healing. I want to be over." },
      { tipo: "h", texto: "IV." },
      { tipo: "p", texto: "You ask what i am becoming, but becoming is a curse. Growth is a cancer, fullfilment is a joke whispered in hospice halls. The best version of me is when i am no longer required to be. No Voice, no hunger, no Reflection." },
      { tipo: "p", texto: "Only absence. Pure. Beautiful. Absolute." },
      { tipo: "h", texto: "V." },
      { tipo: "p", texto: "So I Unmake myself, not in violence but in ritual disavowal. Each thought discarded, each dream drowned, each identity peeled away. Like Rotting Skin from Bone. Until nothing remains but the shape of what once was. And that shape, that hollow, is perfect." },
      { tipo: "h", texto: "Final Word:" },
      { tipo: "p", texto: "I will not be remembered, i will not be avenged, i will not be saved, i will not be. The best version of me is when i am no more. Etch it into the walls of your cage and wait for the silence to agree." },
    ],
  },
  {
    titulo: "What Becomes the Sun",
    genero: "Fluxo de inConsciência",
    data: "Setembro 2026",
    capa: "whatbecomes.jfif",
    paragrafos: [
      "Eyes closed to what becomes the sun, pain uncoils and all strength gives way. In utter exasperation, make the fire kiss the earth. All the wonders we cannot see. Read the keeper's refrain: a starless sky touching rough waters. In God's hands, a dead being wails. Eyes bleed, lungs collapse, hands ache, arms let go.",
      "And still the heart refuses silence, turning beneath the weight of everything already bled. Mouths open six feet under, no more languages. Now the sky finally withdraws its remaining light; nothing answers back. The keeper lowers his eyes and watches the water swallow the horizon. He watches the black tide carry fragments of a world long forgotten. There is no dawn behind the clouds, only a slow combustion of what was once believed eternal.",
      "The hands reach into darkness and find only themselves, trembling and incapable. The emptiness of holding what is already gone. Somewhere beyond sight, a bell tolls beneath the skin, each note cutting deeper into the bleeding veins.",
      "The Sun keeps rising mercilessly, burning through closed eyelids, through prayer, through every fragile image of salvation. What remains is the wound beneath the wound. The special place where suffering becomes indistinguishable from light. And there, at the edge of pain, something formless opens its eyes.",
    ],
  },
  {
    titulo: "Born of a Miasmic Void",
    genero: "Fluxo de inConsciência",
    data: "Agosto 2026",
    capa: "miasmic.jpg",
    paragrafos: [
      "The ardor of the flesh. We are the conduits of God's masquerade. Selfishness and greed are exacerbated through bigotry. Allow the holy fall to walk among us; feed it with the blood of a thousand men. Laureate the despised with the fangs of putrescent seraphs; carve their remains with the bile of their faith. Bring the Man King closer to his ruin. We will gnaw his worms, and their secretions will become the revelation. Salute the forms which cannot be described because human eyes are not ready for this gift. We see nothing beyond earthly mediocrities, and we will die as insects, crushed by the weight of hope. The landscapes start churning, and the soil revolves in purulent roots, sickened and bloated. Breed a thousand mouths that will sing in exaltation for the one who is formless and unreachable.",
    ],
  },
  {
    titulo: "Discordant Cells",
    genero: "Fluxo de inConsciência",
    data: "Julho 2026",
    capa: "kathe.png",
    paragrafos: [
      "I have been trying to determine where the disagreement began because surely there must have been a moment so infinitesimal that neither blood nor nerve considered it worthy of notice, a division so ordinary that it dissolved into the anonymous industry of flesh, a single cell pausing before the ancient covenant that every other cell had accepted without memory, without pride, without ever imagining its own disappearance as a sacrifice, and perhaps health has never been strength at all but only an immeasurable accumulation of quiet abdications, billions of microscopic lives surrendering themselves without resentment so that something incapable of existing alone might continue believing itself singular, and then one cell remembered something the others had forgotten, or perhaps it forgot the only thing that mattered, that it belonged to a body before it belonged to itself, and from that imperceptible lapse an entirely different philosophy began to unfold, one that recognized no organism, no communion, no future beyond the ecstasy of uninterrupted continuation, because there is something terrifyingly persuasive about a life that acknowledges no law except its own persistence, something almost immaculate in its refusal to kneel before limitation, and I could not hate it because hatred still presupposes an ethical distance while this felt infinitely older than morality, as though life itself had finally spoken without the disguises imposed upon it by equilibrium, revealing that cooperation had always been the exception and multiplication the first commandment, and the healthy cells, those nameless custodians of continuity, continued repairing, yielding, dying at precisely appointed hours with an obedience so complete that it resembled prayer, while elsewhere another congregation was assembling beneath the same skin, preaching a gospel in which every division justified another division until growth itself became indistinguishable from conquest, and I began to suspect that cancer was never an invasion but an interpretation, one possible reading of existence among countless others, the reading in which every fragment proclaims itself sufficient, every boundary becomes an insult, every restraint an act of violence against possibility, and what if civilizations have always suffered from the same delirium, what if empires, religions, ideologies, even consciousness itself are nothing more than malignant repetitions of this microscopic certainty, each convinced that its own expansion is identical with truth, each multiplying beyond proportion until the structure that sustained it begins to suffocate beneath the unbearable abundance of its own success, because the body does not perish from the absence of life but from its excess, from life liberated from every obligation except to continue, from cells no longer capable of imagining a whole greater than themselves, and perhaps that is the oldest catastrophe concealed within every living thing, not mortality but the possibility that one part will awaken to itself so completely that it will forget the impossible miracle of belonging, until the organism collapses beneath the weight of innumerable private eternities, each convinced that one more division will finally complete what no division can ever accomplish.",
    ],
  },
  {
    titulo: "The Darkness in the Mouth of god",
    genero: "Fluxo de inConsciência",
    data: "Julho 2026",
    capa: "Themouth.png",
    paragrafos: [
      "There was never a beginning, beginnings belong to creatures that still believe in mornings. I remember only the damp warmth of that impossible mouth, where all light arrived already exhausted, stripped of its radiance like an animal dragged too long across stone. Every star was a fragment of enamel reflecting a light it could never produce, every constellation a vein beneath an immeasurable tongue, every prayer another drop of saliva descending toward a stomach where eternity fermented with the patience of mold. I walked without feet, because flesh had long surrendered its right to shape me, and every step was another contraction of the throat carrying me deeper into the anatomy of the divine, where angels had cartilage instead of wings, where prophets dissolved into mucus before their revelations reached the ears of the dying, where the saints could not be told apart from the parasites feeding on the wounds that faith had left.",
      "I searched for the face of god until i understood i had mistaken his hunger for his gaze. Everything that had ever loved me had been a flavor lingering between his teeth. My mother, whose voice once resembled warm bread cooling on a table, was now a thread of marrow trapped in an ancient molar. my father's silence had calcified into tartar older than air. Every embrace i remembered had been reduced to calcium, to dust, to the brittle architecture of things that survive only because they have forgotten how to breathe. i wanted to call this abandonment, but abandonment implies distance, and there was none. nothing exists outside the mouth of god, not the living, not the dead, not the unborn, who floated like translucent larvae beneath his palate, waiting for names that would never descend, because language itself had become another organ, digesting whoever tried to pronounce his word.",
      "Darkness was not the absence of light but its fulfillment: the final honesty of illumination after every lie had burned away. I watched suns collapse not into black holes but into pupils dilating with recognition, galaxies folding like strips of blackened flesh between teeth that never ceased their slow grinding, and each collision of worlds produced a flame that could never be extinguished. Time no longer flowed, because blood no longer circulated, tt coagulated around memories that went on decaying without disappearing, each second attached to the next like infected tissue refusing both life and death, until chronology itself smelled of sweet rot and old rain trapped inside abandoned Mortuaries, where even the crucifix had forgotten the weight of his corpse.",
      "I placed my hands upon the tongue of god and felt continents still trembling beneath its skin. Civilizations were a faint bitterness dissolving in saliva. Lovers embraced only because digestion had not yet separated them. Children dreamed inside cavities where extinction resembled sleep. And i understood that the apocalypse would never arrive because it had always been occurring, with infinite tenderness, one heartbeat consumed by another, one hope softened until it could be swallowed without resistance, one universe descending after the next into a silence so complete that even despair lacked the strength to pronounce itself.",
      "Then i opened my own mouth and found no difference between the abyss inside me and the abyss consuming everything beyond me. Every hunger had always belonged to the same body. Every scream had always echoed in the same throat. Every death had always been the slow movement of the same tongue, searching patiently for another fragile world to dissolve against the roof of eternity. I welcomed the darkness the way one welcomes forgotten blood returning through an old wound... fearlessly, without redemption, without the illusion that anything had ever existed beyond this chewing. the final sacrament was never bread, nor flesh, nor blood, but consumption itself: the intimacy of being devoured by the only god vast enough to mistake love for extinction.",
    ],
  },
  {
    titulo: "A Roda dos Suicidas",
    genero: "Crônica",
    data: "Julho 2026",
    capa: "Roda.jpg",
    paragrafos: [
      "Há muito tempo minha mulher vem me contando sobre um lugar, no hospital onde ela trabalha, em que toda sexta-feira um grupo de pessoas se reúne para falar sobre suas experiências com o suicídio. Eu imediatamente pensei em Chuck Palahniuk e seu Clube da Luta. Imaginei um clube onde as pessoas se unem para pular de prédios, fazer festa de aniversário com bolo de chumbinho (se bem que, aqui no Brasil, ultimamente isso tem acontecido bastante).",
      "Eu tenho essa admiração secreta pelos suicidas, essa coragem de quebrar o curso natural que a vida impõe. Lembro de Bill Ward dizer, certa vez, que o suicídio era uma solução permanente para um problema passageiro. Sigo pensando nisso. Sigo pensando em George Minois. Sigo pensando em Fernando José de Almeida e seu Elogio à Saudade. Fico imaginando o que eu diria se fosse lá, porque, segundo a conja, é necessário compartilhar.",
      "Eu penso na morte todos os dias, eu vejo a morte todos os dias. Novamente penso no homem subterrâneo de Dostoiévski, mas já entendi que essa é a minha sombra e que tenho minhas formas de deixar esse lado escoar. O que eu diria se fosse questionado na roda dos suicidas?",
      "Provavelmente eu falaria do Juliano Ferro, que se matou no começo dos anos 2000, deixando uma filha pequena, e teve o corpo encontrado em estado avançado de putrefação. Eu achava o Juliano um cara muito engraçado e nunca imaginei que ele fosse capaz de uma coisa dessas. Depois falaria do Samuel, um conhecido de Itu que tomou Diabo Verde. Sobreviveu, mas depois sofreu uma hemorragia e partiu. Eu gostava dele.",
      "Pouco depois, uma menina que trabalhava comigo, a Giovana, se enforcou em um Natal. Era filha única. Acho que essas são, oficialmente, as três pessoas com quem convivi que meteram um Ctrl+Shift+Del em si mesmas.",
      "Mas, no fundo, no fundo, acho que eu falaria do meu irmão Adriano, meu irmão mais velho. Acredito que, quando a fé dele parou de fazer sentido, a vida dele também parou. Ele sofreu um infarto, mas já tinha deixado de se cuidar. Não queria ir ao médico. Parou de se alimentar. De certa forma, ele se entregou.",
      "O ódio que eu já sentia de crente se intensificou no dia do velório dele, quando um dos fiéis da igreja veio conversar comigo e disse que meu irmão costumava afirmar que \"era melhor estar com Deus\". Naquele momento, olhei para o caixão dele, vi a família inteira chorando e pensei comigo: \"Nossa, Deus deve ser um grande arrombado, então.\"",
      "Veremos. Talvez eu faça essa visita.",
    ],
  },
  {
    titulo: "Velórios e Furiosos",
    genero: "Crônica",
    data: "Julho 2026",
    capa: "velorios.jpg",
    paragrafos: [
      "Dias atrás, eu estava dirigindo quando um rabecão do IML de São Paulo passou por mim. Lembrei que, quando eu era criança, meu sonho era ser motorista de rabecão em Hortolândia e me deparar com as maiores atrocidades que o ser humano era capaz de fazer com o outro.",
      "Recordo-me de conversar com um homem que morava no meu bairro. Não lembro seu nome, mas foi a partir das conversas que eu tinha com ele que nasceu esse desejo de conduzir restos humanos pelas ruas da cidade. Ele fazia esse trabalho e me contava, em detalhes, as cenas que encontrava nas regiões periféricas de Hortolândia. Segundo suas palavras: \"Você não acredita: é pai que mata filho, filho que mata pai, pai que mata mulher. Isso sem contar os que encontramos depois de semanas.\"",
      "Esses últimos eram os que mais me fascinavam: a putrefação humana, o abandono, os vermes. Assassinatos nunca me interessaram muito. Eu sempre perguntava sobre acidentes, corpos despedaçados ou pessoas encontradas já em estado avançado de decomposição. Nunca tive a oportunidade de encontrar um cadáver, como o povo encontra dinheiro por aí; para mim, isso seria sorte.",
      "Penso que, se fosse médico, certamente seguiria a Antropologia Forense. Não suporto gente viva. Não gosto de histórias com final feliz. O fim mesmo não é bonito quando visto de perto. Não adianta romantizar. A própria condição humana já abraça o horror de encarar a vida. Lembro-me de Carolina Maria de Jesus: \"Não há coisa pior na vida do que a própria vida.\"",
      "Voltei minha atenção para dentro do carro e vi o rabecão do IML pegar uma saída. Então, voltei à realidade. Lembrei da primeira frase de Memórias do Subsolo, de Dostoiévski: \"Eu sou um homem doente.\"",
      "Realmente, nunca fui uma pessoa de gostos comuns. Sempre fui cheio de compulsões e manias. A morbidez é um vício. O contato constante com a realidade, desde muito cedo, impulsionou-me para os cantos mais obscuros da música, da literatura e da arte.",
      "Às vezes penso que esse fascínio nunca foi pela morte, mas pela ausência das ilusões que sustentam os vivos. Os mortos já não precisam justificar seus fracassos, suas virtudes ou seus pecados. Restam apenas matéria e silêncio. Talvez toda a minha obsessão não passe da tentativa de encontrar, na decomposição de um corpo, uma verdade que jamais encontrei nos homens.",
      "O rabecão desapareceu na saída da Vinte e Três, e eu continuei dirigindo. Por alguns segundos, tive a sensação de que era eu quem havia tomado a saída errada. Não porque desejasse estar ali dentro, entre os mortos, mas porque, desde muito cedo, aprendi que eles sempre tiveram mais a me dizer do que a maioria dos vivos.",
      "Hoje entendo que eu não queria dirigir um rabecão. Queria apenas estar o mais perto possível do único acontecimento absolutamente honesto da existência. Todo o resto sempre me pareceu excesso de linguagem.",
      "(Mentira. Ainda quero digirir um Rabecão)",
    ],
  },
  {
    titulo: "An Ekphrasis of a Man Who Lost His Faith",
    genero: "Ensaio",
    data: "Julho 2026",
    capa: "The_Maw.png",
    blocos: [
      { tipo: "p", texto: "I wonder what were your thoughts on Lev Nikolayevich Myshkin. Too bad I started reading stuff right before you were gone, honestly, i didn’t even know you could read that kind of stuff. But I keep asking myself what would you think about some of those characters. But i get why you liked Dostoevsky, he was very christian, “The Idiot” shows it wide open. Although you tried hard, i was never into it (jesus)." },
      { tipo: "p", texto: "Last night I took a Walk, I remember you liked it. And I took a picture of a tower, the sky was in the background. Some people believe they are going to be there after death, in space. But i feel something else when i look up at night. I wrote it for you:" },
      { tipo: "citacao", texto: "There’s a star out there, but also, there’s no life where it shines. We see it shining through an inescapable void, a very unreachable path. Yet, we see it" },
      { tipo: "p", texto: "To behold a star is to engage in a sensory paradox. We perceive light as a present, tangible warmth, yet the source may have perished aeons ago. The “inescapable void” mentioned is not merely a physical distance measured in light-years; it is the ontological gap between the observer and the observed. We inhabit a world of biological urgency, breath, and decay, while the star exists in a realm of “no life.”" },
      { tipo: "p", texto: "The “unreachable path” suggests that our connection to the sublime is purely optical, never physical. We are spectators to a brilliance that does not acknowledge us, shining in a vacuum that would extinguish our very existence." },
      { tipo: "p", texto: "The star is there, but it is a thing of no one. It is an “it”, a pulse of prehistoric fire that does not know it is shining, just as the cockroach does not know it is a cockroach. It exists in the “inescapable void,” which is not the space between galaxies, but the space between my hand and what my hand touches." },
      { tipo: "p", texto: "We see it. That is the horror and the grace." },
      { tipo: "p", texto: "To see the star is to be wounded by a light that has no life in it. It is a sterile beauty, a mineral indifference that mirrors the silence in my own room. I look at it and I want to give it a name, to call it “hope” or “guidance,” but the star refuses my baptism. It remains “the unreachable path.” It is a light that does not warm; it only reveals the vastness of the dark that I inhabit." },
      { tipo: "p", texto: "And yet, my eyes intercept it. In this intersection, between the dead light and my living, trembling sight, a third thing is born. It is not the star, and it is not me. It is the “instante-já” (I am really grateful you existed, Clarice). It is the moment where I accept that the void is not empty, but full of an absence that shines." },
      { tipo: "p", texto: "I am the life that watches the “no life.” I am the one who gives the void a witness. To see the star is to accept the mysterious life of those who will one day die, standing before the eternal life of that which was never born." },
      { tipo: "p", texto: "You have become my star, brother." },
    ],
  },
  {
    titulo: "Narcisyfus",
    genero: "Fluxo de inConsciência",
    data: "Junho 2026",
    capa: "Narcysifus.jpg",
    paragrafos: [
      "I raise my face toward the surface only to confirm that it is still there, that I am still assembled enough to be reflected. The light borrowed from the room presses against me and something gives way beneath the skin. Recognition is never neutral. The moment my features cohere in the glass, the flesh loosens its claim. Time does not pass, it just liquefies. Veins dull their color, cartilage softens, the mouth forgets its own closure. The mirror keeps a perfect distance while feeding on what it returns. Each glance advances the process. What should take years collapses into seconds. I look again to measure the damage and the act of measuring deepens it. Awareness accelerates rot. Vitreous clouds behind the eyes as if sight itself were expiring. Teeth sway, no longer anchored by certainty. The jaw begins to unthread language. I watch myself become less capable of naming what is happening while understanding it with unbearable clarity. Turning away does nothing. The image persists internally, replaying with more detail than the surface ever offered. I am compelled back to it, as if horror itself were a form of gravity. The face reforms just enough between glances to be legible again, just enough to continue the labor. Putrefaction does not arrive as collapse it arrives as refinement. Layers peel with patience. Identity sloughs quietly. I begin to sense the weight of repetition. This is not aging. This is punishment. The mirror is a summit I am condemned to climb, dragging myself upward only to arrive at myself again, more spent, more porous. There is no lesson waiting at the top. No release. Only proof that recognition is corrosive, that the self cannot survive sustained observation. The surface fractures eventually. Hairline cracks spread across the glass, but the shattering does not free me. Each shard holds a version of the same decline. Multiple angles, identical outcomes. There is no escape from reflection once the mechanism has begun. Even absence reflects. Even darkness carries my outline. When the eyes finally fail and collapse inward, when sight dissolves into pressure and heat, something reconstructs me. Not fully. Never fully. Just enough. Enough face. Enough coherence. Enough flesh to be seen again. The cycle resets without mercy or intention. I am Narcisyfus! I am Narcisyfus! I decay through recognition. And I will always look again.",
    ],
  },
  {
    titulo: "Cinzas em Areia Negra",
    genero: "Poesia",
    data: "Junho 2026",
    poema: true,
    capa: "cinzas.png",
    paragrafos: [
      "Sou o plural que afogou tentando nadar no singular,\num labirinto de carne contra o solo,\num feto ornamental na lata de lixo do mundo.",
      "Vivo pela dádiva do não ser,\nmas o dia mostra suas presas\ne dilacera cada esperança acumulada como lixo até o teto.\nMinha mente é um domicílio insalubre\nonde nenhum pensamento respira sem apodrecer.",
      "Tento auscultar o ventre da morte\nmas ela me devolve um espelho\num raio-x clandestino,\nonde vidas ofegam dentro de mim,\ncomo raízes de um deus ruborizado\npela vergonha de nos ter imaginado.",
      "Meus frutos são pútridos.\nColhi cada um no pomar de Dante,\ndiante do púlpito pedregoso,\nentre serpentes que pregam com as mandíbulas.",
      "A escritura se fecha dentro do outro\nrevelando anseios nodosos,\nalimentando-se de terrores triviais,\nmedos com dentes,\npalavras que morrem no instante em que são ditas.",
      "Não quero te dizer nada.\nMinha fragilidade se recusa às circunvoluções sangrentas.\nO mundo está preso comigo,\nrespirando o mesmo lodo glandular,\nobservando cadáveres inchados sorrindo sob o sol que os consome.",
      "Sou um erro da minha própria imaginação,\num acumulador de ruína,\num coração que ainda bate,\nmas não ecoa mais em lugar algum.",
      "É fácil me emaranhar nos fios da minha dor,\ndifícil é entrar no abismo do outro sem me perder inteiro.",
      "Mesmo que decifre minhas palavras,\nelas partem de uma realidade hierática,\nperdida, oculta, irreparável.\nNão significam.\nSangram.",
      "E no fim, novamente me pergunto:\nqual o propósito de continuar vivo,\nsabendo que tudo o que amamos será apagado?",
      "Talvez sejamos só isso:\num epitáfio em algum Araçá,\nou apenas cinzas,\ndeitadas com resignação\nsobre a areia negra\ndo esquecimento.",
    ],
  },
  {
    titulo: "Onde o Homem Apodrece em Si",
    genero: "Poesia",
    data: "Junho 2026",
    poema: true,
    capa: "memory.jpeg",
    paragrafos: [
      "Vivo entre fungos e vigas tortas\nNa terra úmida do que fui\nOnde até a luz sente nojo\nE o tempo não passa, só flui",
      "Sou verme consciente e covarde\nSabedoria podre na carne\nMeu grito é mudo, mas arde\nComo ácido preso na alma que parte",
      "Não sou bom, nem sou mau… sou o resto\nUm eco do que não tem gesto",
      "Onde o homem apodrece em si\nSem grito, sem glória, sem fim\nOnde a verdade fede\nE o pensamento sangra devagar",
      "Falo sozinho pra lembrar que existo\nE cuspo nas tuas certezas limpas\nTenho orgulho da minha lama\nPois tua virtude é feita de cinzas",
      "Sonhei em ser herói por um segundo\nMas tropecei no próprio nojo\nCada gesto meu é escárnio\nCada perdão, um refluxo rouco",
      "Se me amas, me odeies primeiro\nPois só o ódio é verdadeiro",
      "Onde o homem apodrece em si\nLar de vermes que pensam demais\nOnde o orgulho é doença antiga\nE a razão… uma farsa que cai",
      "“Eu sabia o que era certo…\nE fiz o contrário.\nPor desprezo.\nPor prazer”",
      "EU SOU A DOR QUE SABE!",
      "Onde o homem apodrece em si\nOnde Deus é um espelho sujo\nOnde pensar é um castigo\nE viver… um erro contínuo",
    ],
  },
  {
    titulo: "Cada País Tem o Raskólnikov Que Merece",
    genero: "Ensaio",
    data: "Junho 2026",
    capa: "chikolnikov.png",
    blocos: [
      { tipo: "p", texto: "Cada país tem o Raskólnikov que merece. O nosso é Francisco da Costa Rocha, mais conhecido como Chico Picadinho. Se não me falha a memória, foi no livro de Ilana Casoy, “Serial Killers: Made in Brazil” (2004), que li pela primeira vez que Chico Picadinho lia Dostoiévski. Naquela época, aos 20 anos, eu não costumava ler nada além disso. Recentemente, contudo, adquiri o hábito da leitura e, pasmem, Dostoiévski bateu em cheio com o meu gosto. Decidi, então, procurar novamente aquela informação sobre a veneração do criminoso pelo autor russo e encontrei na Wikipédia o seguinte trecho:" },
      { tipo: "citacao", texto: "Estudante de Direito à época dos crimes, Chico Picadinho é um homem muito lúcido e, até hoje, passa seus dias praticando pintura. Ao cometer seus crimes, ele agiu sob a influência do romance Crime e Castigo de Dostoiévski, a quem chamou de deus em uma entrevista." },
      { tipo: "p", texto: "A partir disso, resolvi traçar alguns paralelos entre Rodion Românovitch Raskólnikov e Chico Picadinho." },
      { tipo: "p", texto: "Os crimes cometidos por Francisco da Costa Rocha permanecem entre os casos mais emblemáticos da história criminal brasileira. Além da brutalidade dos assassinatos, chama a atenção o fato de o criminoso ter declarado admiração por Fiódor Dostoiévski e afirmado ter sido influenciado pelo romance Crime e Castigo. Essa aproximação entre realidade e literatura convida a uma reflexão sobre a chamada \"teoria do homem extraordinário\", desenvolvida pelo personagem Rodion Raskólnikov. Embora os crimes de Chico Picadinho não possam ser explicados exclusivamente por uma influência literária, sua identificação com a obra de Dostoiévski permite analisar como a racionalização intelectual do crime se relaciona com a tentativa de transcender os limites morais impostos à maioria dos indivíduos." },
      { tipo: "p", texto: "O verniz de erudição que cercava o assassino brasileiro sobressai como um elemento perturbador. Não estamos diante de um criminoso impulsionado pela miséria material, mas sim por uma miséria existencial que encontra na literatura dostoievskiana um perigoso ecossistema. Assim como Rodion Raskólnikov teorizou a existência de “homens extraordinários”, indivíduos cuja suposta superioridade intelectual os desobrigaria do cumprimento das leis humanas, Rocha parecia enxergar em seu próprio intelecto uma justificativa para o isolamento e, posteriormente, para a transgressão. Contudo, onde o personagem de Dostoiévski buscava uma fundamentação sociológica e utilitarista para o homicídio, a realidade de Chico Picadinho revela uma distorção: a filosofia não foi a causa geradora de seus crimes, mas a maquiagem estética utilizada para tentar conferir dignidade metafísica ao sadismo puro." },
      { tipo: "h", texto: "O Homem Extraordinário em Dostoiévski" },
      { tipo: "p", texto: "Em Crime e Castigo, Raskólnikov sustenta que a humanidade está dividida entre homens ordinários (os \"piolhos\") e extraordinários. Os primeiros devem obedecer às leis e às normas morais; os segundos teriam o direito de violá-las em nome de objetivos superiores. Para justificar sua teoria, o personagem menciona figuras históricas como Napoleão, argumentando que grandes transformações sociais frequentemente exigem o derramamento de sangue. O assassinato da agiota Aliona Ivánovna surge, assim, como uma tentativa de testar sua própria condição: Raskólnikov deseja descobrir se pertence ao grupo dos homens excepcionais ou à massa comum." },
      { tipo: "h", texto: "Chico Picadinho e a Intelectualização do Crime" },
      { tipo: "p", texto: "A figura de Chico Picadinho apresenta um aspecto que favorece a comparação com Raskólnikov: ambos são homens instruídos e conscientes de seus atos. Estudante de Direito à época dos crimes, Chico não correspondia ao estereótipo do criminoso puramente impulsivo ou incapaz de refletir sobre suas ações. Sua admiração declarada por Dostoiévski sugere uma possível identificação com personagens que procuram interpretar o crime não apenas como um ato de violência, mas como uma experiência existencial. Nesse sentido, a referência a Crime e Castigo pode ser entendida como uma tentativa de atribuir profundidade filosófica a atos que, na realidade, permanecem moralmente condenáveis." },
      { tipo: "h", texto: "A Dupla Face da Prostituição: Sônia Marmeládova vs. A Realidade dos Crimes" },
      { tipo: "p", texto: "Se na arquitetura moral de Crime e Castigo a figura de Sônia Marmeládova surge como o farol de transcendência capaz de guiar o criminoso para fora do labirinto de seu próprio orgulho, na trágica realidade de Francisco da Costa Rocha a mulher marginalizada assume um papel radicalmente inverso. Onde Rodion Raskólnikov encontra o sagrado no profano, curvando-se diante do sofrimento de Sônia, Chico Picadinho enxerga um receptáculo para suas projeções mais sombrias. Margareth Suida e Ângela de Souza da Silva não foram para ele agentes de redenção, mas vítimas de uma misoginia e de traumas pessoais, como o histórico de abandono materno, que a literatura dostoievskiana não pôde curar." },
      { tipo: "p", texto: "A fragmentação literal e macabra que Rocha impôs aos corpos dessas mulheres funciona, portanto, como o avesso exato da unificação espiritual proposta por Dostoiévski: enquanto o escritor russo reconstrói a alma de seu assassino através do amor de uma prostituta, o esquartejador brasileiro destrói a carne de suas vítimas para tentar estancar, sem sucesso, a hemorragia de sua própria mente doente." },
      { tipo: "h", texto: "O Fracasso da Excepcionalidade" },
      { tipo: "p", texto: "Entretanto, a principal mensagem de Dostoiévski não é a defesa da teoria do homem extraordinário, mas sim a sua crítica contundente. Ao longo do romance, Raskólnikov descobre que não consegue escapar das consequências psicológicas do assassinato. O peso da culpa, o isolamento e o sofrimento revelam que sua suposta superioridade era uma ilusão. De forma semelhante, a trajetória de Chico Picadinho demonstra que a inteligência e a capacidade de reflexão não colocam o indivíduo acima da lei ou da responsabilidade moral. A tentativa de explicar ou glamorizar o crime por meio de referências literárias não elimina a gravidade concreta dos atos cometidos." },
      { tipo: "h", texto: "Literatura, Crime e Autonarrativa" },
      { tipo: "p", texto: "A influência de Crime e Castigo sobre Chico Picadinho pode ser compreendida menos como a causa dos crimes e mais como uma forma de construção de sua própria identidade pós-fato. Ao invocar Dostoiévski, o criminoso aproxima-se da figura do intelectual atormentado que busca um sentido maior para suas ações terríveis. Essa associação transforma o crime em narrativa, permitindo ao autor dos atos enquadrá-los em um contexto filosófico mais amplo. Contudo, a leitura crítica do romance mostra que Dostoiévski pretendia justamente demonstrar os limites e os perigos dessa racionalização soberba." },
      { tipo: "h", texto: "Conclusão" },
      { tipo: "p", texto: "A comparação entre Chico Picadinho e Raskólnikov revela a permanência de uma questão fundamental: pode um indivíduo colocar-se acima das normas morais comuns? Em Crime e Castigo, Dostoiévski responde negativamente, mostrando que a pretensão de excepcionalidade conduz inevitavelmente ao sofrimento e ao fracasso. A admiração de Chico Picadinho pelo romance torna seu caso especialmente relevante para a criminologia brasileira, pois evidencia como a literatura pode ser instrumentalizada para interpretar e justificar a própria psicopatia. No entanto, tanto na ficção quanto na realidade, a figura do homem extraordinário termina desmentida pelas consequências psicológicas, jurídicas e morais do crime." },
    ],
  },
  {
    titulo: "Into The Crest of a Blade",
    genero: "Fluxo de inConsciência",
    data: "Junho 2026",
    capa: "Raskol.jpg",
    paragrafos: [
      "The meek now are deceased, they searched for shelter, not knowing they were already asleep in their own graves.",
      "Sharp axes, bitter toasts. Blood adorning the perpetrator’s wrists like stolen jewelry.",
      "Behold the masterpiece one more time before vanishing through the cracks in men’s justice.",
      "No faces. No expressions. After so many blows, nothing remains but shoulders, teeth, hair and redemption.",
      "Through destroyed flesh I see clearer. Through ravaged tissue I no longer tremble.",
      "I am not afraid. I am not afraid. I am not afraid.",
    ],
  },
  {
    titulo: "Hissing Woe",
    genero: "Poesia",
    data: "Junho 2026",
    poema: true,
    capa: "hissing.jpg",
    paragrafos: [
      "The mirror grins first, needle, teeth,\nYou are already dead and drowned in lies,\nYou just forgot to stop breathing",
      "I press my forehead against the mirror,\n(Cold like the barrel of dad's gun)\nTwo skulls now, mine and yours,\nThe one that whispers… Do it! DO IT!\nWhose voice? Mine Theirs? Does it even matter now?",
      "The Razor winks from the sink\nA straight line it promises\nBlue is no longer the warmest color\nRed is the only one that stays,\n(I test on my thumb – the blood beads)\nLike tears, but thicker, honest.",
      "I hear the walls breathing,\n(in, out, in, out)\nThey are laughing, the mirror corrects,\nEveryone is laughing\n(I hear them now – Neighbors, nurses\nThe girl who left years ago\nHe giggles stuck on the blades).",
      "I could paint the tiles\nWhite to crimson, clean to chaos\nArterial Entropy it's art the razor insists\nThe Last thing you'll make that means something\n(The Water is still running – how long until it floods?\nHow Long until the screams drown?)",
      "A shadow hits the window\n(but this time I don't look)\nI let it die\nNothing stays the mirror sighs\nNothing ever stays,",
      "It fits my hand like a key\nFinally whispers the other me,\nOpen the door.",
    ],
  },
  {
    titulo: "Prurient Autolysis",
    genero: "Fluxo de inConsciência",
    data: "Junho 2026",
    capa: "prurient.jpg",
    paragrafos: [
      "I have seen death more than i should. I became nourishment for my own decadence. Compulsion secretes into enzymatic ruins. I can still taste what i just buried. And the craving survives after the purpose is gone. There came a point, though I could not identify when precisely the shift had occurred, when I ceased to understand whether I was pursuing something or merely pursuing the sensation of pursuit itself, because desire had long ago detached from its object and continued independently with the stubbornness of an abandoned mechanism still trembling after impact, and I remember thinking, in those hours when sleep had become less a refuge than a temporary interruption of whatever process had already begun beneath the surface, that perhaps this had always been the arrangement from the beginning, that perhaps every appetite concealed within itself the blueprint for its own catastrophe, carrying in secret a patient and microscopic appetite directed inward, not toward satisfaction but toward gradual consumption, a hunger uninterested in being fed and interested only in persisting. And then I began to notice things, not externally, because the world outside had already become difficult to distinguish from repetition and weather and stale movement, but internally, subtle rearrangements, small sensations difficult to locate precisely, as though certain structures had begun loosening their loyalty to one another, as though my thoughts had ceased behaving like thoughts and instead had become fluids moving through me with obscure intentions, dissolving edges, softening distinctions, carrying pieces of myself from one dark interior place into another, and I found myself with the increasingly disturbing impression that I was no longer thinking about my own deterioration but participating in it, that observation itself had become a solvent. Because there is a terrible possibility hidden inside prolonged attention, namely that whatever remains under examination for too long eventually begins to lose its coherence, and I felt this occurring not metaphorically but almost physically, with the certainty of a body recognizing an injury before the mind has learned of it, and I wondered whether all this time I had mistaken self-awareness for clarity when it had actually been a much slower and more intimate process of decomposition, something enzymatic, something patient, because decay, unlike violence, never appears in a hurry, it merely waits for structures to grow tired of maintaining themselves. And desire remained there through all of it, strangely untouched, still pulsing, still insisting, stripped now of all recognizable purpose, wanting without knowing what it wanted, feeding itself upon its own continuation, and I understood then, with a kind of exhausted horror, that perhaps this was the final obscenity, not that I was being consumed, but that I had become the appetite doing the consuming, that I had become both the mouth and the dissolving tissue, both the question and the corrosion eating slowly through its answer.",
    ],
  },
  {
    titulo: "A Corrente Atlântica",
    genero: "Fluxo de inConsciência",
    data: "2012",
    capa: "corrente.jpg",
    paragrafos: [
      "Sinto toda essa violência, o ódio displicente que abocanha centenas de vidas. Encare o cadáver da fé e da esperança, sorria sobre as vísceras expostas e decifre os mandamentos dentre os vermes famintos. Endoparasitas e hospedeiros bradando por um pedaço de sua consanguinidade moribunda.",
      "A grandeza em seu coração é maior do que qualquer fator externo. O deus que as pessoas veneram não é real, tanto que a grande maioria dos seres humanos se concentra somente naquilo que eles são e não naquilo que eles podem se tornar.",
      "Meu coração enfrenta um turbilhão de memórias pútridas, acariciando as chamas que consomem minhas feridas. O passado me apunhala com lâminas pérfidas, ainda posso sentir o veneno corroendo meus tecidos, dilacerando amores e paixões, sangrei essas últimas memórias sobre o terreno árido onde meu passado foi sepultado.",
      "Sou obrigado a ler os olhos da realidade mesmo não sendo capaz de interpretá-la. São palavras e sentimentos em demasia que se concatenam entre sorrisos falsos e lágrimas hipócritas. Vibrações inexplicáveis que me levam além da matéria que os olhos compreendem. Vejo onde a beleza dessa existência se esconde. Bem perto dos olhos.",
      "Alguns buracos na alma serão eternos e certos sorrisos nunca se apagarão. Quanto mais brilhantes, mais distantes e dolorosos. Meu amor foi uma fortaleza que padeceu na escuridão; meu amor é como um rio que tenta alcançar um mar que já secou.",
    ],
  },
];

export default function CorrenteAtlantica() {
  const gridRef = useScrollReveal(".corrente-card", 120);
  const [searchParams, setSearchParams] = useSearchParams();
  const [aberto, setAberto] = useState(null);
  const [copiado, setCopiado] = useState(false);

  const abrir = (texto) => {
    setAberto(texto);
    setCopiado(false);
    setSearchParams({ t: slugify(texto.titulo) });
  };

  const fechar = useCallback(() => {
    setAberto(null);
    setCopiado(false);
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  // Lock page scroll while the modal is open. Driven by state so the cleanup
  // runs on unmount too: leaving the page with the modal open used to strand
  // body { overflow: hidden }, killing scrolling on every other page.
  useEffect(() => {
    if (!aberto) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [aberto]);

  // Deep link: open the matching text when arriving with ?t=<slug>
  useEffect(() => {
    const slug = searchParams.get("t");
    if (!slug) return;
    const encontrado = textos.find((t) => slugify(t.titulo) === slug);
    if (encontrado) {
      setAberto(encontrado);
    }
    // Run once on mount; open/close afterwards is handled by abrir/fechar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const partilhar = useCallback(
    async (e) => {
      e.stopPropagation();
      if (!aberto) return;
      const base = window.location.href.split("#")[0];
      const url = `${base}#/corrente?t=${slugify(aberto.titulo)}`;
      if (navigator.share) {
        try {
          await navigator.share({ title: aberto.titulo, url });
        } catch {
          /* user dismissed the share sheet */
        }
        return;
      }
      try {
        await navigator.clipboard.writeText(url);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
      } catch {
        /* clipboard unavailable */
      }
    },
    [aberto]
  );

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e) => {
      if (e.key === "Escape") fechar();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [aberto, fechar]);

  return (
    <main>
      <div
        className="corrente-bg"
        aria-hidden="true"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}Deadstoievski.jpg)`,
        }}
      />
      <div className="corrente-gradient" aria-hidden="true" />
      <section className="hero-section">
        <h2>A Corrente Atlântica</h2>
        <div className="divider" />
        <p className="subtitle">Black Holes Whispering in Tongues.</p>
      </section>

      <div className="corrente-grid" ref={gridRef}>
        {textos.map((texto) => (
          <article
            className="corrente-card"
            key={texto.titulo}
            onClick={() => abrir(texto)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                abrir(texto);
              }
            }}
          >
            <div className="corrente-img-wrap">
              <img
                src={`${import.meta.env.BASE_URL}${texto.capa}`}
                alt={texto.titulo}
                loading="lazy"
              />
            </div>
            <div className="corrente-caption">
              <div className="corrente-titulo">{texto.titulo}</div>
              <span className="selo">{texto.genero}</span>
              <span className="conto-data corrente-data">{texto.data}</span>
            </div>
          </article>
        ))}
      </div>

      {aberto && (
        <div
          className="text-modal active"
          onClick={(e) => {
            if (e.target === e.currentTarget) fechar();
          }}
        >
          <button className="lightbox-close" aria-label="Fechar" onClick={fechar}>
            &times;
          </button>
          <article className="text-modal-panel">
            <div className="text-modal-header">
              <span className="conto-titulo">{aberto.titulo}</span>
              <div className="conto-meta">
                <span className="selo">{aberto.genero}</span>
                <span className="conto-data">{aberto.data}</span>
                <button
                  className="share-btn"
                  onClick={partilhar}
                  aria-label="Share"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="18" cy="5" r="3" />
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <line x1="8.6" y1="10.5" x2="15.4" y2="6.5" />
                    <line x1="8.6" y1="13.5" x2="15.4" y2="17.5" />
                  </svg>
                  <span>{copiado ? "Copiado!" : "Share"}</span>
                </button>
              </div>
            </div>
            <div className={`conto-corpo${aberto.poema ? " poema" : ""}`}>
              {aberto.blocos
                ? aberto.blocos.map((bloco, i) => {
                    if (bloco.tipo === "h")
                      return <h4 className="conto-subtitulo" key={i}>{bloco.texto}</h4>;
                    if (bloco.tipo === "citacao")
                      return <blockquote className="conto-citacao" key={i}>{bloco.texto}</blockquote>;
                    return <p key={i}>{bloco.texto}</p>;
                  })
                : aberto.paragrafos.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </article>
        </div>
      )}
    </main>
  );
}
