export type WildlifeCategory = 'mammals' | 'reptiles' | 'birds';

export interface PhotoAttribution {
  src: string;
  alt: string;
  photographer: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

export interface WildlifeSpecies {
  id: string;
  category: WildlifeCategory;
  nameEn: string;
  nameSi: string;
  scientificName: string;
  photo: PhotoAttribution;
  shortEn: string;
  shortSi: string;
  descriptionEn: string;
  descriptionSi: string;
  habitatEn: string;
  habitatSi: string;
  factsEn: string[];
  factsSi: string[];
  observationEn: string;
  observationSi: string;
}

export const AUTHENTIC_PHOTOS: Record<string, PhotoAttribution> = {
  heroMotherCalf: {
    src: '/src/assets/photos/elephant_with_young.webp',
    alt: 'Wild Sri Lankan elephant mother and calf walking beside grasslands and water in Udawalawe National Park',
    photographer: 'M.S Dulan De Silva',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sri_Lankan_elephant_with_young,_Udawalawe_NP.jpg',
  },
  elephantPortrait: {
    src: '/src/assets/photos/elephant_udawalawe_np.webp',
    alt: 'Wild Sri Lankan elephant standing in green dry-zone vegetation at Udawalawe National Park',
    photographer: 'M.S Dulan De Silva',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sri_Lankan_elephant,_Udawalawe_NP.jpg',
  },
  grownTusker: {
    src: '/src/assets/photos/elephant_adult_portrait.webp',
    alt: 'Adult male Sri Lankan tusker emerging from dense scrub woodland in Udawalawe National Park',
    photographer: 'Manelka Jayasundara',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Grown_Elephant_at_Udawalawe_National_Park.jpg',
  },
  elephantsHerdScrub: {
    src: '/src/assets/photos/elephants_udawalawa_herd.webp',
    alt: 'Wild Sri Lankan elephants and calf walking across golden tall grasses in Udawalawe National Park',
    photographer: 'Ganiarachchi',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Udawalawa_Elephants_Srilanka.jpg',
  },
  asianElephantScrub: {
    src: '/src/assets/photos/asian_elephant_scrub.webp',
    alt: 'Wild Sri Lankan elephant raising its trunk amidst lush Udawalawe bushland',
    photographer: 'Prasadtharanga',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Asian_Elephant_in_Udawalawe_National_Park,_Sri_Lanka.jpg',
  },
  elephantCloseEncounter: {
    src: '/src/assets/photos/elephant_close_encounter.webp',
    alt: 'Wild Sri Lankan elephant foraging quietly among dry-zone brush in Udawalawe National Park',
    photographer: 'Andrew Currie',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Close_Encounter_(236625915).jpeg',
  },
  waterBuffalo: {
    src: '/src/assets/photos/water_buffalo_udawalawe.webp',
    alt: 'Wild water buffalo standing in bright green grassland in Udawalawe National Park',
    photographer: 'wsThushansenevirathna',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wild_buffalo_udawalawe_national_park.jpg',
  },
  spottedDeerReservoir: {
    src: '/src/assets/photos/spotted_deer_udawalawe.webp',
    alt: 'Herd of Sri Lankan spotted deer grazing beside a wild elephant along Udawalawe Reservoir shore',
    photographer: 'Kavishka Kulathilaka',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:A_herd_of_spotted_deers_spotted_with_a_beautiful_Asian_elephant_near_the_Udawalawe_reservoir,_in_Sri_Lanka.jpg',
  },
  muggerCrocodile: {
    src: '/src/assets/photos/mugger_crocodile_udawalawe.webp',
    alt: 'Mugger crocodile resting partially submerged near muddy bank in Udawalawe National Park',
    photographer: 'Z thomas',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Krokodile_im_Uda_Walawe_National_Park_1.jpg',
  },
  indianPeacock: {
    src: '/src/assets/photos/peacock_displaying_udawalawe.webp',
    alt: 'Indian peacock displaying iridescent tail feathers along a sunlit track in Udawalawe National Park',
    photographer: 'M.S Dulan De Silva',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Indian_peacock_displaying,_Udawalawe_NP.jpg',
  },
  changeableHawkEagle: {
    src: '/src/assets/photos/changeable_hawk_eagle_udawalawe.webp',
    alt: 'Changeable hawk-eagle soaring across clear skies in Udawalawe National Park',
    photographer: 'M.S Dulan De Silva',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Changeable_hawk-eagle_in_flight_in_Udawalawe,_Sri_lanka._11.jpg',
  },
  paintedStork: {
    src: '/src/assets/photos/painted_stork_udawalawe.webp',
    alt: 'Painted stork wading and foraging in shallow water at Udawalawe National Park',
    photographer: 'P.Lindgren',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Painted_stork_(Mycteria_leucocephala),_Udawalawe_National_Park,_Sri_Lanka.jpg',
  },
  blueTailedBeeEater: {
    src: '/src/assets/photos/blue_tailed_bee_eater_udawalawe.webp',
    alt: 'Two blue-tailed bee-eaters perched on slender branches in Udawalawe National Park',
    photographer: 'Hasala Abhilasha',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Blue-tailed_bee-eaters,_Udawalawe_National_Park.jpg',
  },
  toqueMacaque: {
    src: '/src/assets/photos/toque_macaque_udawalawe.webp',
    alt: 'Endemic Sri Lankan toque macaque peeking through woodland foliage in Udawalawe National Park',
    photographer: 'Andrew Currie',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sri_Lankan_Macaque_(235883627).jpeg',
  },
  reservoirReflections: {
    src: '/src/assets/photos/reservoir_reflections_udawalawe.webp',
    alt: 'Green grassy shoreline and woodland tree line mirrored in calm waters of Udawalawe National Park',
    photographer: 'Itsnamina',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Reflections_on_water.jpg',
  },
  reservoirPanorama: {
    src: '/src/assets/photos/reservoir_udawalawe_panorama.webp',
    alt: 'Wide expanse of Udawalawe Reservoir waters backed by distant southern mountain ridges',
    photographer: 'AntanO',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Udawalawe_National_Park_(Udawalawa_Reservoir).jpg',
  },
  udawalaweRiverSunset: {
    src: '/src/assets/photos/udawalawe_river_sunset.webp',
    alt: 'Sunlit river margin with weathered deadwood and dry-zone trees inside Udawalawe National Park',
    photographer: 'Ganiarachchi',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Udawalawe_National_park_Srilanka.jpg',
  },
  safariGameDrive: {
    src: '/src/assets/photos/safari_game_drive_udawalawe.webp',
    alt: 'Open-top 4x4 safari jeep parked along savannah plains beneath ancient deadwood trees in Udawalawe',
    photographer: 'Andrew Currie',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Game_Drive_(235983849).jpeg',
  },
  safariTrack: {
    src: '/src/assets/photos/safari_track_udawalawe.webp',
    alt: 'Red-earth safari trail winding through open tall grasslands and acacia trees in Udawalawe National Park',
    photographer: 'Julie Anne Workman',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Uda_Walawe_safari_track.jpg',
  },
};

export const WILDLIFE_SPECIES: WildlifeSpecies[] = [
  {
    id: 'sri-lankan-elephant',
    category: 'mammals',
    nameEn: 'Sri Lankan Elephant',
    nameSi: 'ශ්‍රී ලංකා වන අලියා',
    scientificName: 'Elephas maximus maximus',
    photo: AUTHENTIC_PHOTOS.elephantPortrait,
    shortEn: 'Matriarchal herds roaming open savannahs and reservoir shores.',
    shortSi: 'විවෘත සවානා තෘණභූමි හා ජලාශ ඉවුරු අතර සැරිසරන අලි රංචු.',
    descriptionEn:
      'The largest and darkest of Asian elephant subspecies, the Sri Lankan elephant is the ecological keystone of Udawalawe. Herds of females and calves are guided by elder matriarchs, while solitary bulls roam between feeding corridors.',
    descriptionSi:
      'ආසියානු අලි උප විශේෂ අතර විශාලතම සහ පැහැයෙන් තදම විශේෂය වන ශ්‍රී ලංකා වන අලියා උඩවලවේ ප්‍රධාන පාරිසරික සාධකයයි. වැඩිහිටි මව් ඇතින්නකගේ නායකත්වයෙන් රංචු සැරිසරන අතර තනි ඇතුන් වන මංකඩ ඔස්සේ ගමන් කරයි.',
    habitatEn: 'Tall Panicum grasslands, riverine scrub, and Udawalawe Reservoir margins.',
    habitatSi: 'උස් තෘණභූමි, ගංගාශ්‍රිත කටු පඳුරු සහ උඩවලව ජලාශ තීරය.',
    factsEn: [
      'A small percentage of Sri Lankan bull elephants carry visible tusks; many tuskless males are known locally as Aliya.',
      'Elephants shape Udawalawe’s savannah by grazing coarse grasses and dispersing seeds across kilometers.',
      'Daily water intake can exceed 100 liters, drawing families to the reservoir at dawn and dusk.',
    ],
    factsSi: [
      'ශ්‍රී ලංකා පිරිමි අලින්ගෙන් සුළු ප්‍රතිශතයකට පමණක් දළ පිහිටන අතර දළ රහිත පිරිමි සතුන් අලියා ලෙස හැඳින්වේ.',
      'රළු තෘණ ආහාරයට ගැනීමෙන් හා බීජ ව්‍යාප්ත කිරීමෙන් අලින් උඩවලවේ සවානා පරිසරය පවත්වා ගනී.',
      'දිනකට ජලය ලීටර් 100 කට අධික ප්‍රමාණයක් පානය කරන අතර උදෑසන හා සවස ජලාශය වෙත පැමිණෙති.',
    ],
    observationEn:
      'Observed freely along open grassland plains and near water edges; movements shift daily with rainfall and forage.',
    observationSi:
      'විවෘත තෘණභූමි හා ජලාශ ඉවුරු අසල නිදහසේ දැකගත හැකි වුවද, වර්ෂාව හා ආහාර අනුව ගමන් මග වෙනස් වේ.',
  },
  {
    id: 'water-buffalo',
    category: 'mammals',
    nameEn: 'Wild Water Buffalo',
    nameSi: 'වල් මී හරකා',
    scientificName: 'Bubalus arnee',
    photo: AUTHENTIC_PHOTOS.waterBuffalo,
    shortEn: 'Sturdy wetland grazers wallowing in shallow marshes beside egrets.',
    shortSi: 'සුදු කොකුන් සමඟ නොගැඹුරු තෙත්බිම්වල ලගින ශක්තිමත් මී හරකුන්.',
    descriptionEn:
      'Adapted to Udawalawe’s seasonal mudflats and reservoir bays, water buffalo spend warm midday hours partially submerged to regulate body temperature while cattle egrets forage for insects disturbed at their hooves.',
    descriptionSi:
      'උඩවලවේ මඩ වගුරු හා ජලාශ බොකු ආශ්‍රිත පරිසරයට හුරු වූ මී හරකුන්, දහවල් උණුසුමෙන් මිදීමට ජලයේ ලගින අතර ඔවුන් අසල කෘමීන් අල්ලන සුදු කොකුන් නිරන්තරයෙන් දැකිය හැකිය.',
    habitatEn: 'Shallow reservoir inlets, seasonal mud wallows, and wet sedge meadows.',
    habitatSi: 'නොගැඹුරු ජලාශ අතු ගංගා, මඩ වගුරු සහ තෙත් තෘණ පිටි.',
    factsEn: [
      'Sweeping crescent-shaped horns spread widely to defend calves against predators.',
      'Wallowing leaves mineral mud coats that protect skin from biting insects and harsh sun.',
    ],
    factsSi: [
      'අඩසඳ ආකාරයට විහිදුණු විශාල අං යුගලය පැටවුන් විලෝපිකයන්ගෙන් ආරක්ෂා කිරීමට උපකාරී වේ.',
      'මඩ තවරා ගැනීමෙන් හිරු රශ්මියෙන් හා කෘමි දෂ්ටනවලින් සම ආරක්ෂා වේ.',
    ],
    observationEn:
      'Commonly seen resting near marshy inlets, though herds move deeper into reed beds during high water.',
    observationSi:
      'තෙත්බිම් ඉවුරු අසල නිරීක්ෂණය කළ හැකි අතර ජල මට්ටම ඉහළ යන විට පඳුරු අතරට ඇදේ.',
  },
  {
    id: 'spotted-deer',
    category: 'mammals',
    nameEn: 'Sri Lankan Spotted Deer',
    nameSi: 'ශ්‍රී ලංකා තිත් මුවා',
    scientificName: 'Axis axis ceylonensis',
    photo: AUTHENTIC_PHOTOS.spottedDeerReservoir,
    shortEn: 'Alert woodland herds with russet coats dappled in bright white spots.',
    shortSi: 'රන්වන් දුඹුරු සම මත සුදු තිත් සහිත සංවේදී වන මුව රංචු.',
    descriptionEn:
      'Graceful and vigilant, Sri Lankan spotted deer gather in open glades near acacia groves and along Udawalawe Reservoir shorelines. Their sharp alarm barks often alert the entire savannah when a predator moves quietly through scrub.',
    descriptionSi:
      'කඩිසර හා සංවේදී සතෙකු වන ශ්‍රී ලංකා තිත් මුවා කටු පඳුරු හා ජලාශ ඉවුරු අසල විවෘත බිම්වල රංචු වශයෙන් සැරිසරයි. විලෝපිකයෙකු පැමිණෙන විට ඔවුන් නගන අනතුරු ඇඟවීමේ හඬ මුළු වනයටම ඇසේ.',
    habitatEn: 'Forest edges, shaded scrublands, and sunlit savannah clearings.',
    habitatSi: 'වනාන්තර මායිම්, සෙවණ සහිත පඳුරු බිම් සහ විවෘත තෘණ පිටි.',
    factsEn: [
      'Stags shed and regrow branching antlers annually in sync with dry-zone seasons.',
      'Often forage near wild elephants and beneath troops of macaques and langurs.',
    ],
    factsSi: [
      'පිරිමි මුවන්ගේ අං තට්ටු වාර්ෂිකව හැලී නැවත වර්ධනය වේ.',
      'බොහෝ විට වන අලින් හා වඳුරු රංචු අසල විවෘත තෘණ බිම්වල ආහාර ගනිති.',
    ],
    observationEn:
      'Frequently encountered in morning and late afternoon hours along woodland borders and shoreline grass.',
    observationSi:
      'උදෑසන හා සවස් කාලයේ වන මායිම් හා ජලාශ ඉවුරු අසල නිරීක්ෂණය කළ හැකිය.',
  },
  {
    id: 'mugger-crocodile',
    category: 'reptiles',
    nameEn: 'Mugger Crocodile',
    nameSi: 'හැල කිඹුලා',
    scientificName: 'Crocodylus palustris',
    photo: AUTHENTIC_PHOTOS.muggerCrocodile,
    shortEn: 'Freshwater ambush reptiles resting calmly in clay tanks and reservoir coves.',
    shortSi: 'වැව් ඉවුරු සහ නොගැඹුරු දියේ නිසලව රැඳී සිටින මිරිදිය කිඹුලන්.',
    descriptionEn:
      'Native to Sri Lanka’s inland tanks and rivers, the broad-snouted mugger crocodile regulates its body heat on sunlit mudbanks before slipping quietly beneath Udawalawe’s calm freshwater pools.',
    descriptionSi:
      'ශ්‍රී ලංකාවේ අභ්‍යන්තර වැව් හා ගංගාවලට ආවේණික හැල කිඹුලා උදෑසන මඩ ඉවුරු මත අව්ව තපිමින් සිරුරේ උෂ්ණත්වය පාලනය කර ගනී.',
    habitatEn: 'Calm reservoir coves, river tributaries, and seasonal waterholes.',
    habitatSi: 'නිසල ජලාශ බොකු, අතු ගංගා සහ වනගත වැව්.',
    factsEn: [
      'Mugger crocodiles dig burrows into riverbanks to shelter during extreme drought.',
      'They play a vital sanitation role in aquatic food webs.',
    ],
    factsSi: [
      'දැඩි නියං කාලවලදී ගං ඉවුරු තුළ ගුහා හාරා රැකවරණය ලබති.',
      'ජලජ පරිසර පද්ධතියේ සමතුලිතතාවය රැකීමට වැදගත් කාර්යභාරයක් ඉටු කරයි.',
    ],
    observationEn:
      'Seen basking quietly or floating near calm reservoir shorelines; submerges swiftly if disturbed.',
    observationSi:
      'නිසල ජල තීර අසල නිහඬව සිටින අතර ශබ්දයක් ඇසුණු විගස දිය යට සැඟවේ.',
  },
  {
    id: 'indian-peafowl',
    category: 'birds',
    nameEn: 'Indian Peafowl',
    nameSi: 'මොණරා',
    scientificName: 'Pavo cristatus',
    photo: AUTHENTIC_PHOTOS.indianPeacock,
    shortEn: 'Iridescent emerald plumage displaying across sunlit forest tracks.',
    shortSi: 'හිමිදිරි වන අරණේ පිල් විදහා දිදුලන නිල් කොළ පැහැති මොණරුන්.',
    descriptionEn:
      'Males display shimmering iridescent trains along open scrub clearings and dirt tracks, while resonant morning calls echo from tall roosting trees across Udawalawe’s dry-zone woodland.',
    descriptionSi:
      'විවෘත පඳුරු බිම්වල පිල් විදහා රංගනයේ යෙදෙන මොණරුන්ගේ නාදය උදෑසන උඩවලව වනාන්තරය පුරා රැව් පිළිරැව් දෙයි.',
    habitatEn: 'Dry-zone thorny scrub, open grasslands, and tall roosting trees.',
    habitatSi: 'වියළි කලාපීය කටු පඳුරු, විවෘත තෘණභූමි සහ උස් ගස් මුදුන්.',
    factsEn: [
      'Microscopic crystal structures in feather barbules create the brilliant emerald-blue shimmer.',
      'Peafowl roost high in remnant trees at dusk to stay safe from ground predators.',
    ],
    factsSi: [
      'පිහාටුවල ඇති සූක්ෂ්ම ව්‍යුහයන් හිරු එළිය පරාවර්තනය කරමින් දිදුලන වර්ණ මවයි.',
      'සැන්දෑවේදී ගොඩබිම් විලෝපිකයන්ගෙන් බේරීමට උස් ගස් මුදුන්වල ලැගුම් ගනිති.',
    ],
    observationEn:
      'Frequently spotted displaying along dirt tracks or perched high on acacia branches.',
    observationSi:
      'වැලි පාරවල් අසල පිල් විදහන අයුරු හෝ උස් ගස් අතු මත රැඳී සිටින අයුරු දැකගත හැකිය.',
  },
  {
    id: 'changeable-hawk-eagle',
    category: 'birds',
    nameEn: 'Changeable Hawk-Eagle & Raptors',
    nameSi: 'කොණ්ඩා රාජාලියා සහ උකුස්සන්',
    scientificName: 'Nisaetus cirrhatus',
    photo: AUTHENTIC_PHOTOS.changeableHawkEagle,
    shortEn: 'Powerful dry-zone raptors soaring above open savannahs and snags.',
    shortSi: 'විවෘත තෘණභූමි ඉහළ අහසේ පියාසර කරන තියුණු ඇස් ඇති රාජාලියන්.',
    descriptionEn:
      'Udawalawe hosts an impressive guild of raptors—including the crested changeable hawk-eagle (Nisaetus cirrhatus), crested serpent eagle, and grey-headed fish eagle—soaring on midday thermals above the plains.',
    descriptionSi:
      'උඩවලව අහසේ හා උස් ගස් මුදුන්වල කොණ්ඩා රාජාලියා, සර්ප උකුස්සා සහ වැව් රාජාලියා වැනි ප්‍රබල විලෝපික පක්ෂීන් බහුලව වාසය කරති.',
    habitatEn: 'Remnant savannah trees, woodland edges, and open grassland thermals.',
    habitatSi: 'සවානා බිම්වල හුදෙකලා ගස්, වන මායිම් සහ විවෘත අහස් තලය.',
    factsEn: [
      'Changeable hawk-eagles display dramatic dark or pale plumages and powerful broad wings in flight.',
      'Serpent eagles and fish eagles share hunting vantage points on deadwood trees overlooking the reservoir.',
    ],
    factsSi: [
      'පළල් පියාපත් විහිදුවමින් ඉහළ අහසේ සැරිසරන කොණ්ඩා රාජාලියා පහසුවෙන් හඳුනාගත හැකිය.',
      'ජලාශය අවට වියළි ගස් කඳන් රාජාලියන්ට දඩයම් මුරපොළවල් සපයයි.',
    ],
    observationEn:
      'Visible soaring overhead or perched quietly on leafless snags overlooking open grasslands.',
    observationSi:
      'පත්‍ර රහිත වියළි ගස් මුදුන්වල හෝ ඉහළ අහසේ පියාසර කරන අයුරු නිරීක්ෂණය කළ හැකිය.',
  },
  {
    id: 'water-birds',
    category: 'birds',
    nameEn: 'Painted Stork & Water Birds',
    nameSi: 'ලතුවැකියා සහ ජල පක්ෂීන්',
    scientificName: 'Mycteria leucocephala',
    photo: AUTHENTIC_PHOTOS.paintedStork,
    shortEn: 'Storks, pelicans, bee-eaters, and kingfishers gathering along wetland shores.',
    shortSi: 'තෙත්බිම් ඉවුරු අසල රැස්වන ලතුවැකියන්, පැස්තුඩුවන් සහ පිළිහුඩුවන්.',
    descriptionEn:
      'Udawalawe’s wetland bays attract over 180 resident and migratory bird species—from rose-tinted painted storks sweeping shallow water with curved bills to blue-tailed bee-eaters perched along marshy reeds.',
    descriptionSi:
      'උඩවලවේ තෙත්බිම් වෙත නේවාසික සහ සංචාරක පක්ෂි විශේෂ 180 කට අධික සංඛ්‍යාවක් පැමිණේ. නොගැඹුරු දියේ ආහාර සොයන ලතුවැකියන් සහ නිල් පෙඳ බිඟුහරයින් ඒ අතර සුලබය.',
    habitatEn: 'Reservoir marshes, reed islands, and shallow inlet pools.',
    habitatSi: 'ජලාශ තෙත්බිම්, පන් පඳුරු දූපත් සහ නොගැඹුරු දිය කඩිති.',
    factsEn: [
      'Painted storks stir shallow sediment with one foot while feeling for fish with an open bill.',
      'Seasonal migrants arrive between November and March, enriching avian diversity.',
    ],
    factsSi: [
      'ලතුවැකියන් එක් පයකින් මඩ කලතමින් හොටයෙන් මසුන් හඳුනාගෙන දඩයම් කරති.',
      'නොවැම්බර් සිට මාර්තු දක්වා සංචාරක පක්ෂීන් පැමිණීමෙන් පක්ෂි විවිධත්වය ඉහළ යයි.',
    ],
    observationEn:
      'Highest diversity occurs around shallow wetland coves and migratory months.',
    observationSi:
      'නොගැඹුරු ජලාශ බොකු ආශ්‍රිතව සහ සංචාරක සමයේදී බහුලව දැකිය හැකිය.',
  },
  {
    id: 'toque-macaque-other-fauna',
    category: 'mammals',
    nameEn: 'Toque Macaque & Other Fauna',
    nameSi: 'රිළවා සහ අනෙකුත් වන සතුන්',
    scientificName: 'Macaca sinica',
    photo: AUTHENTIC_PHOTOS.toqueMacaque,
    shortEn: 'Endemic Sri Lankan primates alongside jackals, sloth bears, and elusive leopards.',
    shortSi: 'ශ්‍රී ලංකාවට ආවේණික රිළවුන්, රන් නරියන්, වලසුන් සහ දිවියන්.',
    descriptionEn:
      'Beyond elephants, Udawalawe shelters endemic toque macaques (Macaca sinica), tufted grey langurs, golden jackals, mongooses, and rare nocturnal carnivores including Sri Lankan leopards and sloth bears.',
    descriptionSi:
      'වන අලින්ට අමතරව උඩවලව වන රොද තුළ ශ්‍රී ලංකාවට ආවේණික රිළවා, අළු වඳුරා, රන් නරියා සහ ඉතා දුර්ලභව හමුවන දිවියා හා මන්ද වලසා වැනි වන සතුන් වාසය කරති.',
    habitatEn: 'Riverine forest canopies, rocky hillocks, and thorny woodland thickets.',
    habitatSi: 'ගංගාශ්‍රිත වන වියන, ගල් කඳු සහ කටු පඳුරු.',
    factsEn: [
      'The toque macaque is endemic solely to Sri Lanka, named for its whirl-shaped crown of hair.',
      'Sri Lankan leopards and sloth bears remain shy and are uncommonly seen compared to primates and jackals.',
    ],
    factsSi: [
      'රිළවා ශ්‍රී ලංකාවට පමණක් ආවේණික වඳුරු විශේෂයකි.',
      'දිවියන් සහ වලසුන් ඉතා රහසිගත ජීවන රටාවක් ගත කරන බැවින් කලාතුරකින් දක්නට ලැබේ.',
    ],
    observationEn:
      'Troops of toque macaques are active along woodland borders; nocturnal predators are rare sightings.',
    observationSi:
      'වන මායිම් අසල රිළවුන් බොහෝ විට දැකිය හැකි අතර දිවියන් දැකීම ඉතා දුර්ලභය.',
  },
];

export type GalleryCategory =
  | 'ALL'
  | 'ELEPHANTS'
  | 'WILDLIFE'
  | 'LANDSCAPES'
  | 'SAFARI'
  | 'NATURE'
  | 'BIRDS';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'ALL'>;
  titleEn: string;
  titleSi: string;
  captionEn: string;
  captionSi: string;
  photo: PhotoAttribution;
  aspect: 'tall' | 'wide' | 'square';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-mother-calf',
    category: 'ELEPHANTS',
    titleEn: 'Mother & Calf by the Waterhole',
    titleSi: 'දිය කඩිත්ත අසල මව් ඇතින්න සහ පැටවා',
    captionEn: 'Wild Sri Lankan elephant mother guiding her young calf across emerald pasture in Udawalawe.',
    captionSi: 'උඩවලවේ තෘණභූමියේ ජලය අසල පැටවා රැකබලා ගන්නා මව් ඇතින්න.',
    photo: AUTHENTIC_PHOTOS.heroMotherCalf,
    aspect: 'wide',
  },
  {
    id: 'gal-grown-tusker',
    category: 'ELEPHANTS',
    titleEn: 'Tusker Stepping from Woodland',
    titleSi: 'වන අරණෙන් මතු වන ඇත් රජු',
    captionEn: 'Mature Sri Lankan tusker emerging quietly between dry-zone trees and tall foliage.',
    captionSi: 'වන පඳුරු අතරින් නිහඬව ඉදිරියට එන වැඩිහිටි ඇතා.',
    photo: AUTHENTIC_PHOTOS.grownTusker,
    aspect: 'tall',
  },
  {
    id: 'gal-buffalo-marsh',
    category: 'WILDLIFE',
    titleEn: 'Savannah Water Buffalo',
    titleSi: 'තෘණභූමියේ වල් මී හරකා',
    captionEn: 'Wild water buffalo grazing calmly among green monsoon sedges in Udawalawe.',
    captionSi: 'නැවුම් තෘණ අතර නිදහසේ සැරිසරන කුළු මී හරකා.',
    photo: AUTHENTIC_PHOTOS.waterBuffalo,
    aspect: 'square',
  },
  {
    id: 'gal-hawk-eagle',
    category: 'BIRDS',
    titleEn: 'Changeable Hawk-Eagle in Flight',
    titleSi: 'අහසේ සැරිසරන කොණ්ඩා රාජාලියා',
    captionEn: 'Spreading broad wings above Udawalawe savannahs on clear dry-zone thermals.',
    captionSi: 'උඩවලව අහස් තලයේ පියාපත් විහිදා පියාසර කරන කොණ්ඩා රාජාලියා.',
    photo: AUTHENTIC_PHOTOS.changeableHawkEagle,
    aspect: 'square',
  },
  {
    id: 'gal-reservoir-panorama',
    category: 'LANDSCAPES',
    titleEn: 'Udawalawe Reservoir Horizon',
    titleSi: 'උඩවලව ජලාශ ක්ෂිතිජය',
    captionEn: 'Broad freshwater expanse anchored beneath southern mountain silhouettes.',
    captionSi: 'දකුණු කඳු වැටි පසුබිම් කරගත් උඩවලව ජලාශයේ පුළුල් දසුන.',
    photo: AUTHENTIC_PHOTOS.reservoirPanorama,
    aspect: 'wide',
  },
  {
    id: 'gal-peacock-display',
    category: 'BIRDS',
    titleEn: 'Sunlit Peacock Courtship',
    titleSi: 'හිරු එළියේ පිල් විදහන මොණරා',
    captionEn: 'Indian peacock fanning shimmering tail plumage along a quiet woodland track.',
    captionSi: 'වන මාර්ගයක් අසල පිල් විදහා රංගනයේ යෙදෙන මොණරා.',
    photo: AUTHENTIC_PHOTOS.indianPeacock,
    aspect: 'tall',
  },
  {
    id: 'gal-deer-reservoir',
    category: 'WILDLIFE',
    titleEn: 'Elephant & Spotted Deer Shore',
    titleSi: 'ජලාශ ඉවුරේ අලියා සහ තිත් මුවන්',
    captionEn: 'Shared shoreline habitat where spotted deer forage calmly beside a wild elephant.',
    captionSi: 'වන අලියෙකු අසල ජලාශ ඉවුරේ ආහාර සොයන තිත් මුව රංචුව.',
    photo: AUTHENTIC_PHOTOS.spottedDeerReservoir,
    aspect: 'square',
  },
  {
    id: 'gal-safari-track',
    category: 'SAFARI',
    titleEn: 'Red-Earth Savannah Track',
    titleSi: 'රතු පස් සෆාරි මාවත',
    captionEn: 'Winding dirt trail framed by golden grass and acacia canopy under morning sky.',
    captionSi: 'උදෑසන අහස යට රන්වන් තෘණ හා ගස් අතරින් දිවෙන සෆාරි මාවත.',
    photo: AUTHENTIC_PHOTOS.safariTrack,
    aspect: 'square',
  },
  {
    id: 'gal-game-drive',
    category: 'SAFARI',
    titleEn: 'Respectful 4x4 Field Observation',
    titleSi: 'සෆාරි නිරීක්ෂණ රථය',
    captionEn: 'Safari vehicle paused along open plains near weathered deadwood snags.',
    captionSi: 'වියළි ගස් කඳන් අසල විවෘත තැනිතලාවේ නැවැත්වූ සෆාරි රථය.',
    photo: AUTHENTIC_PHOTOS.safariGameDrive,
    aspect: 'wide',
  },
  {
    id: 'gal-bee-eaters',
    category: 'BIRDS',
    titleEn: 'Blue-Tailed Bee-Eaters',
    titleSi: 'නිල් පෙඳ බිඟුහරයින්',
    captionEn: 'Pair of migratory bee-eaters silhouetted along slender sunlit branches.',
    captionSi: 'සිහින් අතු මත වසා සිටින නිල් පෙඳ බිඟුහරයින් යුවළ.',
    photo: AUTHENTIC_PHOTOS.blueTailedBeeEater,
    aspect: 'tall',
  },
  {
    id: 'gal-painted-stork',
    category: 'BIRDS',
    titleEn: 'Painted Stork in Shallows',
    titleSi: 'නොගැඹුරු දියේ ලතුවැකියා',
    captionEn: 'Rose-winged painted stork probing calm reed waters at Udawalawe.',
    captionSi: 'නොගැඹුරු තෙත්බිම් ජලයේ මසුන් සොයන ලතුවැකියා.',
    photo: AUTHENTIC_PHOTOS.paintedStork,
    aspect: 'square',
  },
  {
    id: 'gal-river-dusk',
    category: 'NATURE',
    titleEn: 'Golden Hour on Walawe Margin',
    titleSi: 'වලවේ ඉවුරේ සැන්දෑ ආලෝකය',
    captionEn: 'Sun-bleached driftwood and forested river bends catching evening warmth.',
    captionSi: 'සැන්දෑ හිරු එළියෙන් දිදුලන ගං ඉවුර හා වියළි දැව කඳන්.',
    photo: AUTHENTIC_PHOTOS.udawalaweRiverSunset,
    aspect: 'square',
  },
];

export interface MapLandmarkData {
  id: string;
  lat: number;
  lng: number;
  badgeCode: string;
}

export const MAP_LANDMARKS: MapLandmarkData[] = [
  { id: 'park-center', lat: 6.4639, lng: 80.892, badgeCode: '01' },
  { id: 'reservoir', lat: 6.4383, lng: 80.8555, badgeCode: '02' },
  { id: 'entrance', lat: 6.4396, lng: 80.8856, badgeCode: '03' },
  { id: 'transit-home', lat: 6.4357, lng: 80.8806, badgeCode: '04' },
  { id: 'visitor-info', lat: 6.4408, lng: 80.8868, badgeCode: '05' },
];
