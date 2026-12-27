export type Language = 'en' | 'si';

export interface TranslationContent {
  nav: {
    brand: string;
    home: string;
    about: string;
    wildlife: string;
    experience: string;
    gallery: string;
    conservation: string;
    explore: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
  };
  intro: {
    presents: string;
    title: string;
    tagline: string;
    skip: string;
    loading: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    tagline: string;
    secondaryTagline: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollPrompt: string;
  };
  world3d: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hideControls: string;
    showControls: string;
    presets: {
      overview: string;
      herd: string;
      reservoir: string;
      ridge: string;
    };
    hotspots: {
      herdTitle: string;
      herdDesc: string;
      reservoirTitle: string;
      reservoirDesc: string;
      grasslandTitle: string;
      grasslandDesc: string;
      woodlandTitle: string;
      woodlandDesc: string;
    };
    dragHint: string;
  };
  discover: {
    eyebrow: string;
    title: string;
    lead: string;
    historyTitle: string;
    historyBody: string;
    geographyTitle: string;
    geographyBody: string;
    ecosystemTitle: string;
    ecosystemBody: string;
    reservoirFactTitle: string;
    reservoirFactBody: string;
    metrics: {
      areaLabel: string;
      areaValue: string;
      establishedLabel: string;
      establishedValue: string;
      ecosystemLabel: string;
      ecosystemValue: string;
      locationLabel: string;
      locationValue: string;
    };
  };
  wildlife: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    viewProfile: string;
    habitatLabel: string;
    factsLabel: string;
    observationLabel: string;
    closeModal: string;
    filterAll: string;
    categories: {
      all: string;
      mammals: string;
      reptiles: string;
      birds: string;
    };
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: {
      ALL: string;
      ELEPHANTS: string;
      WILDLIFE: string;
      LANDSCAPES: string;
      SAFARI: string;
      NATURE: string;
      BIRDS: string;
    };
    prev: string;
    next: string;
    close: string;
  };
  safari: {
    eyebrow: string;
    title: string;
    subtitle: string;
    noticeTitle: string;
    noticeBody: string;
    cards: Array<{
      index: string;
      title: string;
      body: string;
      detail: string;
    }>;
    prepTitle: string;
    prepItems: string[];
    photoTitle: string;
    photoItems: string[];
  };
  reservoir: {
    eyebrow: string;
    title: string;
    lead: string;
    body1: string;
    body2: string;
    highlights: Array<{
      title: string;
      desc: string;
    }>;
  };
  conservation: {
    eyebrow: string;
    title: string;
    lead: string;
    pillars: Array<{
      title: string;
      body: string;
    }>;
    ethosQuote: string;
    ethosAttribution: string;
  };
  map: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    layers: {
      terrain: string;
      satellite: string;
      dark: string;
    };
    zoomIn: string;
    zoomOut: string;
    resetView: string;
    coordinatesLabel: string;
    landmarks: Array<{
      id: string;
      name: string;
      category: string;
      description: string;
      note: string;
    }>;
  };
  video: {
    eyebrow: string;
    title: string;
    subtitle: string;
    play: string;
    pause: string;
    fullscreen: string;
    exitFullscreen: string;
    mute: string;
    unmute: string;
    chaptersLabel: string;
    chapters: Array<{
      id: string;
      title: string;
      durationLabel: string;
      caption: string;
    }>;
  };
  footer: {
    parkName: string;
    parkTagline: string;
    description: string;
    navTitle: string;
    exploreTitle: string;
    visitorNoteTitle: string;
    visitorNoteBody: string;
    photoAttributionNote: string;
    designedBy: string;
    studioName: string;
    copyright: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    nav: {
      brand: 'UDAWALAWE',
      home: 'Home',
      about: 'About',
      wildlife: 'Wildlife',
      experience: 'Experience',
      gallery: 'Gallery',
      conservation: 'Conservation',
      explore: 'Explore',
      contact: 'Contact',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    intro: {
      presents: 'RIXORA STUDIO PRESENTS',
      title: 'UDAWALAWE',
      tagline: 'THE KINGDOM OF WILD ELEPHANTS',
      skip: 'Enter Sanctuary',
      loading: 'Preparing Sanctuary',
    },
    hero: {
      eyebrow: 'Sri Lanka · Dry-Zone Savannah Sanctuary',
      title: 'UDAWALAWE',
      tagline: 'The Kingdom of Wild Elephants',
      secondaryTagline: 'Discover the Untamed Beauty of Sri Lanka.',
      description:
        "Experience the extraordinary beauty of Sri Lanka's wild elephant kingdom across golden grasslands, riverine forests, and mirror-still reservoir horizons.",
      ctaPrimary: 'Explore the Wild',
      ctaSecondary: 'Discover the Park',
      scrollPrompt: 'Scroll to enter',
    },
    world3d: {
      eyebrow: 'Interactive Spatial Experience',
      title: 'The Living Savannah in 3D',
      subtitle:
        'Orbit the sculpted savannah basin, observe elephant silhouettes along the reservoir bank, and inspect key ecological zones.',
      hideControls: 'Hide Controls',
      showControls: 'Show Controls',
      presets: {
        overview: 'Sanctuary Overview',
        herd: 'Elephant Crossing',
        reservoir: 'Reservoir Basin',
        ridge: 'Grassland Horizon',
      },
      hotspots: {
        herdTitle: 'Wild Asian Elephant Herd',
        herdDesc:
          'Matriarch-led family groups traverse open grasslands between foraging patches and water margins.',
        reservoirTitle: 'Udawalawe Reservoir Margin',
        reservoirDesc:
          'A perennial water lifeline sustaining dry-season elephant herds, water buffalo, and aquatic birds.',
        grasslandTitle: 'Savannah Tall Grasslands',
        grasslandDesc:
          'Open Panicum maximum and Cymbopogon plains offering vital grazing biomass and clear sightlines.',
        woodlandTitle: 'Dry-Zone Scrub & Teak Canopy',
        woodlandDesc:
          'Scattered shade trees and remnant riverine woodland sheltering leopards, deer, and raptors.',
      },
      dragHint: 'Drag to orbit · Scroll to zoom · Select a viewpoint below',
    },
    discover: {
      eyebrow: 'Natural Heritage & Geography',
      title: 'The Heart of the Wild',
      lead: 'Straddling the border of Sri Lanka’s Sabaragamuwa and Uva provinces, Udawalawe National Park spans roughly 30,821 hectares of open plains, marshland, and dry-monsoon forest.',
      historyTitle: 'Born of Water & Sanctuary',
      historyBody:
        'Designated a national park on 30 June 1972, Udawalawe was created to shelter wild animals displaced by the construction of the Udawalawe Reservoir on the Walawe River. Within years, the open plains regenerated into prime grazing habitat.',
      geographyTitle: 'Where Mountains Meet Savannah',
      geographyBody:
        'Framed to the north by the misty escarpments of the central highlands—including Kaltota and Balangoda ridges—the park’s elevation transitions gently into expansive riverine plains watered by the Walawe Ganga catchment.',
      ecosystemTitle: 'Grassland & Woodland Mosaic',
      ecosystemBody:
        'Unlike Sri Lanka’s denser northern jungles, Udawalawe’s vast tall-grass savannahs—dotted with isolated acacia, wood-apple, and remnant teak plantations—create sweeping visibility across living ecosystems.',
      reservoirFactTitle: 'Biodiversity & Elephant Stronghold',
      reservoirFactBody:
        'Sustained by perennial water and abundant forage, Udawalawe supports one of Sri Lanka’s most significant populations of Elephas maximus maximus alongside water buffalo, spotted deer, mugger crocodiles, and over 180 documented bird species.',
      metrics: {
        areaLabel: 'Protected Area',
        areaValue: '30,821 ha',
        establishedLabel: 'Gazetted',
        establishedValue: 'June 30, 1972',
        ecosystemLabel: 'Primary Biome',
        ecosystemValue: 'Savannah & Dry Forest',
        locationLabel: 'Provinces',
        locationValue: 'Sabaragamuwa & Uva',
      },
    },
    wildlife: {
      eyebrow: 'Documented Fauna',
      title: 'Inhabitants of the Kingdom',
      subtitle:
        'Select any species card to open an editorial field dossier with bilingual ecological notes and habitat context.',
      disclaimer:
        'Natural Wildlife Notice: All animals roam freely across 30,821 hectares of wild habitat. Sightings depend on season, weather, and animal movement and are never guaranteed.',
      viewProfile: 'Open Field Profile',
      habitatLabel: 'Primary Habitat',
      factsLabel: 'Ecological Notes',
      observationLabel: 'Observation Context',
      closeModal: 'Close profile',
      filterAll: 'All Species',
      categories: {
        all: 'All Species',
        mammals: 'Mammals',
        reptiles: 'Reptiles',
        birds: 'Avian Life',
      },
    },
    gallery: {
      eyebrow: 'Visual Monograph',
      title: 'Moments in Golden Light',
      subtitle:
        'Curated editorial plates celebrating the wild elephants, avian life, safari trails, and shimmering waters of Udawalawe.',
      categories: {
        ALL: 'All',
        ELEPHANTS: 'Elephants',
        WILDLIFE: 'Wildlife',
        LANDSCAPES: 'Landscapes',
        SAFARI: 'Safari',
        NATURE: 'Nature',
        BIRDS: 'Birds',
      },
      prev: 'Previous frame',
      next: 'Next frame',
      close: 'Close lightbox',
    },
    safari: {
      eyebrow: 'Field Exploration',
      title: 'Enter the Wild',
      subtitle:
        'Thoughtful preparation transforms a drive across the savannah into a quiet, respectful encounter with living nature.',
      noticeTitle: 'Verified Information Notice',
      noticeBody:
        'Entrance fees, park opening hours, jeep permits, and official safari regulations are governed by the Sri Lanka Department of Wildlife Conservation (DWC) and are subject to change. Confirm official details directly with DWC prior to visiting.',
      cards: [
        {
          index: '01.',
          title: 'Licensed 4x4 Jeep Safaris',
          body: 'Open-top four-wheel-drive vehicles follow designated park tracks alongside experienced local trackers who read fresh footprints and alarm calls.',
          detail: 'Maintain quiet voices and generous distance from every herd.',
        },
        {
          index: '02.',
          title: 'Wildlife Photography',
          body: 'Golden hour at dawn and late afternoon casts warm directional light across red-earth tracks and tall savannah grasses.',
          detail: 'Bring telephoto reach (200–500mm) and beanbags for shutter stability.',
        },
        {
          index: '03.',
          title: 'Nature Observation',
          body: 'Watch beyond the elephant herds—scan lone snags for crested serpent eagles, marsh edges for mugger crocodiles, and thorny scrub for chameleon and bee-eaters.',
          detail: 'Patience rewards careful observers with natural behaviour.',
        },
        {
          index: '04.',
          title: 'Responsible Eco-Tourism',
          body: 'Never crowd feeding elephants, never offer food to wildlife, and keep all plastics and litter inside your vehicle.',
          detail: 'Zero-impact travel preserves Udawalawe for future generations.',
        },
      ],
      prepTitle: 'Visitor Preparation',
      prepItems: [
        'Wear muted earth-toned, breathable cotton clothing suited to warm dry-zone climates.',
        'Carry reusable water bottles, wide-brimmed sun protection, and dust-resistant camera sleeves.',
        'Pack binoculars to observe distant raptors and lakeside herds without closing distance.',
        'Confirm official entry permits, park hours, and weather conditions with DWC before arrival.',
      ],
      photoTitle: 'Safari Photography Tips',
      photoItems: [
        'Shoot at 1/1000s or faster when tracking moving herds or soaring raptors from a resting vehicle.',
        'Ask your driver to switch off the engine at sightings to eliminate vibration and respect wildlife calm.',
        'Expose slightly toward the highlights during sunrise mist to preserve golden sky gradients.',
        'Never use flash photography; rely on natural light and higher ISO sensitivity at twilight.',
      ],
    },
    reservoir: {
      eyebrow: 'The Lifeblood of the Plains',
      title: 'Udawalawe Reservoir',
      lead: 'Built across the Walawe River, this vast expanse of freshwater anchors the park’s dry-season ecology and mirrors Sri Lanka’s southern skies.',
      body1:
        'During dry months between May and September, when smaller seasonal waterholes recede, the Udawalawe Reservoir draws matriarch elephant families, water buffalo wallows, and flocks of painted storks along its mineral-rich shorelines.',
      body2:
        'Weathered skeletons of ancient submerged trees rise silently from the shallow coves—serving as sun-bleached lookout perches for white-bellied sea eagles, grey-headed fish eagles, and cormorants drying their wings at dawn.',
      highlights: [
        {
          title: 'Walawe Catchment',
          desc: 'Fed by rains from the central highlands, sustaining perennial wetlands across the southern dry zone.',
        },
        {
          title: 'Submerged Tree Perches',
          desc: 'Iconic deadwood snags offer vital hunting vantage points for resident fish eagles and kingfishers.',
        },
        {
          title: 'Shoreline Grazing',
          desc: 'Fresh green sedges emerging along receding water margins nourish herds through the peak dry season.',
        },
      ],
    },
    conservation: {
      eyebrow: 'Stewardship & Coexistence',
      title: 'Protect the Wild',
      lead: 'Conservation in Udawalawe is a delicate balance between safeguarding ancient elephant corridors and supporting neighboring rural communities.',
      pillars: [
        {
          title: 'Wild Elephant Protection',
          body: 'Protecting breeding herds of Sri Lankan elephants (Elephas maximus maximus) and maintaining unobstructed movement corridors across surrounding landscapes.',
        },
        {
          title: 'Orphan Care & Rewilding',
          body: 'Adjacent to the park boundary, the Udawalawe Elephant Transit Home rehabilitates orphaned calves with minimal human imprinting until they return to the wild.',
        },
        {
          title: 'Habitat & Wetland Integrity',
          body: 'Preventing invasive plant spread across savannah grasslands and preserving healthy riverine forest buffers for leopard, bear, and avian biodiversity.',
        },
        {
          title: 'Responsible Visitation',
          body: 'Every respectful visitor who follows park distance guidelines and supports community conservation helps ensure human-elephant coexistence endures.',
        },
      ],
      ethosQuote:
        'To witness a wild herd cross golden grasslands at dusk is to understand why this landscape must remain untamed.',
      ethosAttribution: 'Udawalawe Conservation Ethos',
    },
    map: {
      eyebrow: 'Spatial Orientation',
      title: 'Explore the Sanctuary',
      subtitle:
        'Pan and zoom across Udawalawe’s surrounding geography and verified public visitor landmarks.',
      disclaimer:
        'Orientation Notice: Public visitor areas and reservoir geography are shown for reference. Exact animal locations and restricted wildlife tracks are intentionally omitted to protect wildlife safety.',
      layers: {
        terrain: 'Topographic',
        satellite: 'Satellite',
        dark: 'Night Field',
      },
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      resetView: 'Center park',
      coordinatesLabel: 'Coordinates',
      landmarks: [
        {
          id: 'park-center',
          name: 'Udawalawe National Park Plains',
          category: 'Protected Sanctuary',
          description:
            'Expansive dry-zone savannah grasslands, scrub woodland, and riverine habitat spanning roughly 30,821 hectares.',
          note: 'Official DWC permits required for park entry.',
        },
        {
          id: 'reservoir',
          name: 'Udawalawe Reservoir',
          category: 'Perennial Waterbody',
          description:
            'Built on the Walawe River, forming the shimmering western water margin that sustains wildlife during dry months.',
          note: 'Public dam bund viewpoints sit outside the restricted park core.',
        },
        {
          id: 'entrance',
          name: 'Main Entrance Vicinity (Walawe Gate)',
          category: 'Visitor Access Point',
          description:
            'Primary public access zone located along the Thanamalwila–Timbolketiya corridor near the 7th Mile Post.',
          note: 'Confirm official hours and permit requirements with DWC.',
        },
        {
          id: 'transit-home',
          name: 'Elephant Transit Home Vicinity',
          category: 'Conservation Facility',
          description:
            'Rehabilitation sanctuary adjacent to the reservoir border dedicated to caring for orphaned elephant calves prior to wild release.',
          note: 'Observation follows scheduled public viewing windows set by DWC.',
        },
        {
          id: 'visitor-info',
          name: 'Park Information & Museum Area',
          category: 'Visitor Orientation',
          description:
            'Educational displays introducing Udawalawe’s dry-zone ecology, conservation history, and wildlife safety rules.',
          note: 'Located near the main park access junction.',
        },
      ],
    },
    video: {
      eyebrow: 'Moving Pictures',
      title: 'Cinematic Field Reels',
      subtitle:
        'Experience Udawalawe in motion—a synthesized documentary reel with interactive chapter selection, timeline scrubbing, and full-screen viewing.',
      play: 'Play reel',
      pause: 'Pause reel',
      fullscreen: 'Enter full screen',
      exitFullscreen: 'Exit full screen',
      mute: 'Mute audio',
      unmute: 'Enable nature ambience',
      chaptersLabel: 'Documentary Chapters',
      chapters: [
        {
          id: 'dawn-herd',
          title: '01. Dawn Across the Plains',
          durationLabel: '00:15',
          caption: 'A wild Sri Lankan elephant mother and calf beside lush Udawalawe waterholes.',
        },
        {
          id: 'reservoir-mirror',
          title: '02. Horizon of Walawe',
          durationLabel: '00:15',
          caption: 'Wide freshwater expanses of Udawalawe Reservoir framed by southern hills.',
        },
        {
          id: 'wetland-life',
          title: '03. Grazers of the Plains',
          durationLabel: '00:15',
          caption: 'Wild water buffalo grazing quietly amidst green monsoon grasslands.',
        },
        {
          id: 'savannah-dusk',
          title: '04. Red-Earth Safari Trails',
          durationLabel: '00:15',
          caption: 'Winding savannah tracks shaded by scattered acacia under open morning skies.',
        },
      ],
    },
    footer: {
      parkName: 'UDAWALAWE NATIONAL PARK',
      parkTagline: 'The Kingdom of Wild Elephants · Sri Lanka',
      description:
        'An editorial tribute to Sri Lanka’s dry-zone elephant sanctuary, celebrating wild habitats, reservoir wetlands, and respectful wildlife conservation.',
      navTitle: 'Sanctuary',
      exploreTitle: 'Experience',
      visitorNoteTitle: 'Official Information',
      visitorNoteBody:
        'Always verify current park entry fees, opening hours, and wildlife regulations with the Sri Lanka Department of Wildlife Conservation.',
      photoAttributionNote:
        'All wildlife and park photographs are genuine captures from Udawalawe National Park sourced via Wikimedia Commons under Creative Commons attribution licenses.',
      designedBy: 'DESIGNED & DEVELOPED BY',
      studioName: 'RIXORA STUDIO',
      copyright: 'Udawalawe National Park Tribute Experience. Unofficial documentary showcase.',
    },
  },
  si: {
    nav: {
      brand: 'උඩවලව',
      home: 'මුල් පිටුව',
      about: 'උද්‍යානය ගැන',
      wildlife: 'වනජීවීන්',
      experience: 'අත්දැකීම්',
      gallery: 'ගැලරිය',
      conservation: 'සංරක්ෂණය',
      explore: 'සිතියම',
      contact: 'සබඳතා',
      menuOpen: 'මෙනුව විවෘත කරන්න',
      menuClose: 'මෙනුව වසන්න',
    },
    intro: {
      presents: 'RIXORA STUDIO ඉදිරිපත් කිරීමකි',
      title: 'උඩවලව',
      tagline: 'වන අලින්ගේ රාජධානිය',
      skip: 'ප්‍රවේශ වන්න',
      loading: 'වන අරණ සූදානම් වෙමින් පවතී',
    },
    hero: {
      eyebrow: 'ශ්‍රී ලංකාව · වියළි කලාපීය තෘණභූමි අභයභූමිය',
      title: 'උඩවලව',
      tagline: 'වන අලින්ගේ රාජධානිය',
      secondaryTagline: 'ශ්‍රී ලංකාවේ නොඉඳුල් සොබා සෞන්දර්යය අත්විඳින්න.',
      description:
        'රන්වන් තෘණභූමි, ගංගාශ්‍රිත වනාන්තර සහ නිසල ජලාශ ක්ෂිතිජය අතරින් ශ්‍රී ලංකාවේ වන අලි රාජධානියේ අසිරිමත් සුන්දරත්වය විඳගන්න.',
      ctaPrimary: 'වන අරණ ගවේෂණය',
      ctaSecondary: 'උද්‍යානය හඳුනාගන්න',
      scrollPrompt: 'පහළට යන්න',
    },
    world3d: {
      eyebrow: 'අන්තර්ක්‍රියාකාරී ත්‍රිමාණ අත්දැකීම',
      title: 'සජීවී තෘණභූමිය ත්‍රිමාණ දසුනින්',
      subtitle:
        'ත්‍රිමාණ උඩවලව භූමි දර්ශනය වටා සැරිසරමින් ජලාශ ඉවුරේ වන අලි රංචු සහ ප්‍රධාන පාරිසරික කලාප නරඹන්න.',
      hideControls: 'පාලක සඟවන්න',
      showControls: 'පාලක පෙන්වන්න',
      presets: {
        overview: 'සමස්ත දසුන',
        herd: 'අලි රංචුව',
        reservoir: 'ජලාශ ඉවුර',
        ridge: 'තෘණභූමි ක්ෂිතිජය',
      },
      hotspots: {
        herdTitle: 'ශ්‍රී ලංකා වන අලි රංචුව',
        herdDesc:
          'මව් ඇතින්නගේ නායකත්වයෙන් යුත් අලි පවුල් තෘණභූමි සහ ජල මායිම් අතර නිදහසේ සැරිසරයි.',
        reservoirTitle: 'උඩවලව ජලාශ තීරය',
        reservoirDesc:
          'වියළි කාලයේදී වන අලින්, කුළු මී හරකුන් සහ ජල පක්ෂීන්ගේ ජීවනාලිය බඳු වූ නිත්‍ය ජල මූලාශ්‍රය.',
        grasslandTitle: 'සවානා උස් තෘණභූමි',
        grasslandDesc:
          'වන සතුන්ට අවශ්‍ය පෝෂ්‍යදායී ආහාර සහ පැහැදිලි දර්ශන පථයන් සපයන පුළුල් තෘණ තලාවන්.',
        woodlandTitle: 'වියළි කලාපීය වන වියන',
        woodlandDesc:
          'දිවියන්, තිත් මුවන් සහ විලෝපික පක්ෂීන්ට සෙවණ සහ ආරක්ෂාව සපයන ගස් කොළන් සහිත වන රොද.',
      },
      dragHint: 'කැරකැවීමට අදින්න · විශාලනයට scroll කරන්න · දර්ශන කෝණයක් තෝරන්න',
    },
    discover: {
      eyebrow: 'ස්වාභාවික උරුමය සහ භූගෝලය',
      title: 'වන අරණේ හදවත',
      lead: 'ශ්‍රී ලංකාවේ සබරගමුව සහ ඌව පළාත් මායිමේ පිහිටි උඩවලව ජාතික වනෝද්‍යානය හෙක්ටයාර 30,821 ක පමණ විවෘත තෘණභූමි, තෙත්බිම් සහ වියළි මෝසම් වනාන්තරයකින් සමන්විත වේ.',
      historyTitle: 'ජලය හා අභයභූමියේ උපත',
      historyBody:
        'වලවේ ගඟ හරස් කර උඩවලව ජලාශය ඉදිකිරීමෙන් අවතැන් වූ වන සතුන්ට රැකවරණය සැලසීම සඳහා 1972 ජුනි 30 වන දින උඩවලව ජාතික වනෝද්‍යානය ප්‍රකාශයට පත් කරන ලදී.',
      geographyTitle: 'කඳුකරය හා තෘණභූමිය හමුවන තැන',
      geographyBody:
        'උතුරින් කල්තොට සහ බලංගොඩ මීදුම්බර කඳු වැටිවලින් වට වූ උද්‍යානය, වලවේ ගංගා ද්‍රෝණියෙන් පෝෂණය වන පුළුල් තැනිතලා බිම් කරා ක්‍රමයෙන් පහත් වේ.',
      ecosystemTitle: 'තෘණභූමි හා වනාන්තර සංකලනය',
      ecosystemBody:
        'ශ්‍රී ලංකාවේ අනෙකුත් ඝන වනාන්තරවලට වඩා වෙනස් වූ උඩවලවේ විවෘත සවානා තෘණභූමි සහ දිවුල්, තේක්ක හා කටු පඳුරු වන රොද නිසා වනජීවීන් පැහැදිලිව නැරඹීමට හැකියාව ලැබේ.',
      reservoirFactTitle: 'ජෛව විවිධත්වය සහ අලි සම්පත',
      reservoirFactBody:
        'වසර පුරා පවතින ජලය සහ සරු තෘණ නිසා මෙහි සැලකිය යුතු ශ්‍රී ලංකා වන අලි ගහනයක් මෙන්ම කුළු මී හරකුන්, තිත් මුවන්, කිඹුලන් සහ පක්ෂි විශේෂ 180 කට අධික සංඛ්‍යාවක් වාසය කරති.',
      metrics: {
        areaLabel: 'රක්ෂිත භූමි ප්‍රමාණය',
        areaValue: 'හෙක්ටයාර 30,821',
        establishedLabel: 'ප්‍රකාශිත දිනය',
        establishedValue: '1972 ජුනි 30',
        ecosystemLabel: 'ප්‍රධාන පරිසර පද්ධතිය',
        ecosystemValue: 'සවානා හා වියළි වනය',
        locationLabel: 'පළාත්',
        locationValue: 'සබරගමුව සහ ඌව',
      },
    },
    wildlife: {
      eyebrow: 'වාර්තාගත වන සතුන්',
      title: 'රාජධානියේ වැසියෝ',
      subtitle:
        'වන සතුන්ගේ සිංහල සහ ඉංග්‍රීසි විස්තර, වාසස්ථාන සහ පාරිසරික තොරතුරු කියවීමට ඕනෑම කාඩ්පතක් මත ක්ලික් කරන්න.',
      disclaimer:
        'ස්වාභාවික නිරීක්ෂණ සටහන: සියලුම සතුන් හෙක්ටයාර 30,821 ක වනගත පරිසරයක නිදහසේ සැරිසරති. සතුන් දැකගැනීම සෘතු, කාලගුණය හා ස්වාභාවික හැසිරීම් මත රඳා පවතින අතර කිසිදු සතෙකු අනිවාර්යයෙන් දැකිය හැකි බවට සහතික නොවේ.',
      viewProfile: 'විස්තර බලන්න',
      habitatLabel: 'ප්‍රධාන වාසස්ථානය',
      factsLabel: 'පාරිසරික තොරතුරු',
      observationLabel: 'නිරීක්ෂණ පසුබිම',
      closeModal: 'විස්තර වසන්න',
      filterAll: 'සියලුම සතුන්',
      categories: {
        all: 'සියලුම සතුන්',
        mammals: 'ක්ෂීරපායීන්',
        reptiles: 'උරගයින්',
        birds: 'පක්ෂීන්',
      },
    },
    gallery: {
      eyebrow: 'දෘශ්‍ය එකතුව',
      title: 'රන්වන් හිරු එළියේ මොහොතවල්',
      subtitle:
        'උඩවලවේ වන අලින්, පක්ෂි ලෝකය, සෆාරි මාවත් සහ ජලාශ දසුන් සමරන සුවිශේෂී ඡායාරූප එකතුව.',
      categories: {
        ALL: 'සියල්ල',
        ELEPHANTS: 'වන අලින්',
        WILDLIFE: 'වනජීවීන්',
        LANDSCAPES: 'භූමි දර්ශන',
        SAFARI: 'සෆාරි',
        NATURE: 'සොබාදහම',
        BIRDS: 'පක්ෂීන්',
      },
      prev: 'පෙර ඡායාරූපය',
      next: 'ඊළඟ ඡායාරූපය',
      close: 'වසන්න',
    },
    safari: {
      eyebrow: 'වනගත සංචාරය',
      title: 'වන අරණට පිවිසෙන්න',
      subtitle:
        'නිසි පෙර සූදානමක් සහ වගකීම් සහගත හැසිරීමක් සෆාරි ගමනක් සොබාදහම සමඟ ගෞරවනීය බැඳීමක් බවට පත් කරයි.',
      noticeTitle: 'තහවුරු කළ තොරතුරු පිළිබඳ දැනුම්දීම',
      noticeBody:
        'ප්‍රවේශ පත්‍ර ගාස්තු, උද්‍යාන විවෘත වේලාවන්, ජීප් රථ බලපත්‍ර සහ නිල සෆාරි නීති රීති ශ්‍රී ලංකා වනජීවී සංරක්ෂණ දෙපාර්තමේන්තුව (DWC) මගින් පාලනය වේ. සංචාරයට පෙර නිල තොරතුරු තහවුරු කරගන්න.',
      cards: [
        {
          index: '01.',
          title: 'බලපත්‍රලාභී 4x4 ජීප් සෆාරි',
          body: 'පළපුරුදු මඟපෙන්වන්නන් සමඟ නියමිත උද්‍යාන මාර්ග ඔස්සේ ගමන් කරමින් වන සතුන්ගේ පා සටහන් සහ ශබ්ද හඳුනාගන්න.',
          detail: 'සෑම සතෙකුගෙන්ම ගෞරවනීය දුරක් සහ නිහඬතාවයක් පවත්වා ගන්න.',
        },
        {
          index: '02.',
          title: 'වනජීවී ඡායාරූපකරණය',
          body: 'හිමිදිරි උදෑසන සහ සන්ධ්‍යාවේ රන්වන් හිරු එළිය රතු පස් මාවත් සහ තෘණභූමි මත අපූරු ආලෝකයක් මවයි.',
          detail: 'දුර දක්නා කාච (200–500mm) සහ ස්ථාවර ආධාරක භාවිතා කරන්න.',
        },
        {
          index: '03.',
          title: 'සොබාදහම නිරීක්ෂණය',
          body: 'අලි රංචු වලට අමතරව වියළි ගස් මුදුන්හි සිටින උකුස්සන්, ජලාශ ඉවුරේ කිඹුලන් සහ කුරුල්ලන් දෙස අවධානය යොමු කරන්න.',
          detail: 'ඉවසිලිවන්ත නිරීක්ෂණයෙන් ස්වාභාවික වනජීවී චර්යාවන් දැකිය හැක.',
        },
        {
          index: '04.',
          title: 'වගකීම් සහගත පරිසර සංචාරණය',
          body: 'වන සතුන්ට ආහාර ලබා දීමෙන් වළකින්න, සතුන් වට නොකරන්න, සියලුම ප්ලාස්ටික් හා අපද්‍රව්‍ය රථය තුළම තබාගන්න.',
          detail: 'පරිසර හිතකාමී සංචාරය අනාගත පරපුරට උඩවලව සුරකියි.',
        },
      ],
      prepTitle: 'සංචාරක පෙර සූදානම',
      prepItems: [
        'වියළි කලාපීය උණුසුම් දේශගුණයට ගැළපෙන පරිසරයට මුසු වන ලා පැහැති කපු ඇඳුම් පළඳින්න.',
        'නැවත භාවිත කළ හැකි ජල බෝතල්, හිරු ආවරණ හිස්වැසුම් සහ දූවිලි ආරක්ෂක රැගෙන යන්න.',
        'සතුන්ට බාධා නොකර දුර සිට නැරඹීම සඳහා දුරදක්නයක් (Binoculars) රැගෙන යන්න.',
        'පැමිණීමට පෙර වනජීවී සංරක්ෂණ දෙපාර්තමේන්තුවෙන් නිල ප්‍රවේශ කාලසටහන් සහ ගාස්තු තහවුරු කරගන්න.',
      ],
      photoTitle: 'ඡායාරූපකරණ උපදෙස්',
      photoItems: [
        'චලනය වන සතුන් සහ පියාඹන පක්ෂීන් සඳහා 1/1000s හෝ ඊට වැඩි shutter වේගයක් භාවිතා කරන්න.',
        'සතුන් නරඹන අවස්ථාවේ ජීප් එන්ජිම නිවා දැමීමෙන් කැමරා කම්පනය අඩු වී සතුන්ට නිදහස ලැබේ.',
        'උදෑසන මීදුම සහිත අවස්ථාවලදී රන්වන් ආලෝකය රැකගැනීමට exposure පාලනය කරන්න.',
        'කිසිවිටෙක Flash ආලෝකය භාවිතා නොකර ස්වාභාවික ආලෝකය මත රඳා පවතින්න.',
      ],
    },
    reservoir: {
      eyebrow: 'තෘණභූමියේ ජීවනාලිය',
      title: 'උඩවලව ජලාශය',
      lead: 'වලවේ ගඟ හරස් කර ඉදිකරන ලද මෙම මහා ජලාශය වියළි කාලයේදී උද්‍යානයේ සමස්ත පරිසර පද්ධතියම පෝෂණය කරයි.',
      body1:
        'මැයි සිට සැප්තැම්බර් දක්වා වියළි මාසවල කුඩා වැව් හා දිය කඩිති සිඳී යන විට, උඩවලව ජලාශයේ පෝෂ්‍යදායී ඉවුරු වෙත අලි රංචු, කුළු මී හරකුන් සහ ජල පක්ෂීන් ඇදී එති.',
      body2:
        'ජලාශයේ නොගැඹුරු දියෙන් මතුවන පැරණි වියළි ගස් කඳන්, මුහුදු උකුස්සන්, වැව් රාජාලියන් සහ දියකාවුන්ගේ නිහඬ නිරීක්ෂණ මධ්‍යස්ථාන බවට පත්ව ඇත.',
      highlights: [
        {
          title: 'වලවේ ජල පෝෂකය',
          desc: 'මධ්‍යම කඳුකරයෙන් ගලා එන ජලයෙන් දකුණු වියළි කලාපයේ තෙත්බිම් වසර පුරා පණ ගන්වයි.',
        },
        {
          title: 'ජලයේ නැගී සිටින ගස් කඳන්',
          desc: 'මසුන් දඩයම් කරන උකුස්සන්ට සහ පිළිහුඩුවන්ට ස්වාභාවික දඩයම් මුරපොළවල් සපයයි.',
        },
        {
          title: 'ඉවුරු ආශ්‍රිත තෘණභූමි',
          desc: 'ජල මට්ටම බැස යන විට මතුවන නැවුම් කොළ පැහැ තෘණ දැඩි නියඟයේදී අලි රංචු පෝෂණය කරයි.',
        },
      ],
    },
    conservation: {
      eyebrow: 'රැකවරණය සහ සහජීවනය',
      title: 'වන අරණ සුරකින්න',
      lead: 'උඩවලව සංරක්ෂණය යනු පැරණි අලි මංකඩ සුරැකීම සහ අවට ග්‍රාමීය ප්‍රජාවන් සමඟ සමබර සහජීවනයක් ගොඩනැගීමයි.',
      pillars: [
        {
          title: 'වන අලි සංරක්ෂණය',
          body: 'ශ්‍රී ලංකා වන අලි පරපුර සුරැකීම සහ අවට වනාන්තර හරහා සතුන්ගේ නිදහස් සංක්‍රමණ මාර්ග ආරක්ෂා කිරීම.',
        },
        {
          title: 'අලි පැටවුන් රැකබලා ගැනීම',
          body: 'උද්‍යාන මායිමට යාබද ඇත් අතුරු සෙවණ අනාථ අලි පැටවුන් රැකබලා ගෙන නැවත වනගත කිරීම සඳහා පුහුණු කරයි.',
        },
        {
          title: 'වාසස්ථාන සහ තෙත්බිම් සුරැකීම',
          body: 'ආක්‍රමණශීලී ශාක පැතිරීම පාලනය කරමින් දිවියන්, වලසුන් සහ පක්ෂීන් සඳහා ස්වාභාවික වන වැස්ම සුරැකීම.',
        },
        {
          title: 'වගකීම් සහගත සංචාරණය',
          body: 'උද්‍යාන නීති රීතිවලට ගරු කරන සෑම සංචාරකයෙකුම මිනිස්-අලි සහජීවනය ශක්තිමත් කිරීමට දායක වේ.',
        },
      ],
      ethosQuote:
        'සැන්දෑ අඳුරේ රන්වන් තෘණභූමිය හරහා ඇදෙන වන අලි රංචුවක් දැකීම, මෙම භූමිය නොඉඳුල්ව රැකගත යුත්තේ මන්දැයි අපට පසක් කරයි.',
      ethosAttribution: 'උඩවලව සංරක්ෂණ දැක්ම',
    },
    map: {
      eyebrow: 'භූගෝලීය දිශානතිය',
      title: 'අභයභූමිය ගවේෂණය කරන්න',
      subtitle:
        'උඩවලව ජාතික වනෝද්‍යානයේ අවට භූගෝලීය පිහිටීම සහ තහවුරු කළ පොදු සංචාරක ස්ථාන සිතියම මත පරීක්ෂා කරන්න.',
      disclaimer:
        'සිතියම් සටහන: දිශානතිය සඳහා පොදු ස්ථාන සහ ජලාශ පිහිටීම පමණක් දක්වා ඇත. වන සතුන්ගේ ආරක්ෂාව උදෙසා සතුන් සිටින නිශ්චිත ස්ථාන හෝ සීමා කළ මාර්ග ඇතුළත් නොකෙරේ.',
      layers: {
        terrain: 'භූ විෂමතා',
        satellite: 'චන්ද්‍රිකා',
        dark: 'රාත්‍රී සිතියම',
      },
      zoomIn: 'විශාලනය',
      zoomOut: 'කුඩා කිරීම',
      resetView: 'මධ්‍යගත කරන්න',
      coordinatesLabel: 'ඛණ්ඩාංක',
      landmarks: [
        {
          id: 'park-center',
          name: 'උඩවලව ජාතික වනෝද්‍යාන තැනිතලාව',
          category: 'රක්ෂිත අභයභූමිය',
          description:
            'හෙක්ටයාර 30,821 ක් පුරා පැතිරුණු වියළි කලාපීය සවානා තෘණභූමි සහ වනාන්තර කලාපය.',
          note: 'උද්‍යානයට ඇතුළු වීමට නිල DWC අවසරපත් අවශ්‍ය වේ.',
        },
        {
          id: 'reservoir',
          name: 'උඩවලව ජලාශය',
          category: 'නිත්‍ය ජලාශය',
          description:
            'වලවේ ගඟ හරස් කර ඉදිකරන ලද වියළි සමයේ වන සතුන්ට ජලය සපයන මහා ජලාශය.',
          note: 'ජලාශ බැම්මේ නැරඹුම් ස්ථාන රක්ෂිත මධ්‍යයෙන් පිටත පිහිටයි.',
        },
        {
          id: 'entrance',
          name: 'ප්‍රධාන පිවිසුම් කලාපය (වලවේ දොරටුව)',
          category: 'සංචාරක පිවිසුම',
          description:
            'තණමල්විල–තිඹොල්කැටිය මාර්ගයේ 7 වන සැතපුම් කණුව අසල පිහිටි ප්‍රධාන පොදු පිවිසුම් ප්‍රදේශය.',
          note: 'විවෘත වේලාවන් හා බලපත්‍ර DWC වෙතින් තහවුරු කරගන්න.',
        },
        {
          id: 'transit-home',
          name: 'ඇත් අතුරු සෙවණ අවට කලාපය',
          category: 'සංරක්ෂණ මධ්‍යස්ථානය',
          description:
            'අනාථ වූ වන අලි පැටවුන් රැකබලා ගෙන නැවත වනයට මුදා හරින පුනරුත්ථාපන මධ්‍යස්ථානය අවට ප්‍රදේශය.',
          note: 'නැරඹීම DWC නියමිත කාලසටහන් අනුව සිදුවේ.',
        },
        {
          id: 'visitor-info',
          name: 'උද්‍යාන තොරතුරු හා කෞතුකාගාර කලාපය',
          category: 'සංචාරක මගපෙන්වීම',
          description:
            'උඩවලව පරිසර පද්ධතිය, සංරක්ෂණ ඉතිහාසය සහ ආරක්ෂිත නීති හඳුන්වා දෙන අධ්‍යාපනික ප්‍රදර්ශන කලාපය.',
          note: 'ප්‍රධාන පිවිසුම් මංසන්ධිය අසල පිහිටා ඇත.',
        },
      ],
    },
    video: {
      eyebrow: 'චලන චිත්‍රපට',
      title: 'වාර්තා චිත්‍රපට දසුන්',
      subtitle:
        'පරිච්ඡේද තේරීම, කාල රේඛා පාලනය සහ පූර්ණ තිර දසුන සමඟින් උඩවලවේ සජීවී සිනමාත්මක අත්දැකීම විඳගන්න.',
      play: 'ධාවනය කරන්න',
      pause: 'නවතන්න',
      fullscreen: 'පූර්ණ තිරය',
      exitFullscreen: 'පූර්ණ තිරයෙන් ඉවත් වන්න',
      mute: 'ශබ්දය නිහඬ කරන්න',
      unmute: 'සොබා ශබ්දය අරඹන්න',
      chaptersLabel: 'වාර්තා පරිච්ඡේද',
      chapters: [
        {
          id: 'dawn-herd',
          title: '01. හිමිදිරියේ තෘණභූමි ගමන',
          durationLabel: '00:15',
          caption: 'උඩවලවේ තෘණභූමි හා දිය කඩිති අසල සැරිසරන මව් ඇතින්න සහ පැටවා.',
        },
        {
          id: 'reservoir-mirror',
          title: '02. වලවේ ජලාශ ක්ෂිතිජය',
          durationLabel: '00:15',
          caption: 'දකුණු කඳු වැටි පසුබිම් කරගත් උඩවලව ජලාශයේ පුළුල් නිසල දසුන.',
        },
        {
          id: 'wetland-life',
          title: '03. තෙත්බිම් දිවිය',
          durationLabel: '00:15',
          caption: 'හරිත තෘණභූමියේ නිදහසේ ආහාර ගන්නා උඩවලවේ කුළු මී හරකා.',
        },
        {
          id: 'savannah-dusk',
          title: '04. රතු පස් සෆාරි මාවත',
          durationLabel: '00:15',
          caption: 'උස් තෘණ හා කටු පඳුරු අතරින් දිවෙන උඩවලව සෆාරි මාවත.',
        },
      ],
    },
    footer: {
      parkName: 'උඩවලව ජාතික වනෝද්‍යානය',
      parkTagline: 'වන අලින්ගේ රාජධානිය · ශ්‍රී ලංකාව',
      description:
        'ශ්‍රී ලංකාවේ වියළි කලාපීය වන අලි අභයභූමිය, ජලාශ තෙත්බිම් සහ වගකීම් සහගත වනජීවී සංරක්ෂණය සමරන සිනමාත්මක උපහාරයකි.',
      navTitle: 'අභයභූමිය',
      exploreTitle: 'අත්දැකීම්',
      visitorNoteTitle: 'නිල තොරතුරු',
      visitorNoteBody:
        'වත්මන් ප්‍රවේශ ගාස්තු, විවෘත වේලාවන් සහ වනජීවී නීති රීති සෑම විටම ශ්‍රී ලංකා වනජීවී සංරක්ෂණ දෙපාර්තමේන්තුවෙන් තහවුරු කරගන්න.',
      photoAttributionNote:
        'මෙහි අන්තර්ගත සියලුම වනජීවී හා උද්‍යාන ඡායාරූප Wikimedia Commons හරහා Creative Commons බලපත්‍ර යටතේ ලබාගත් සැබෑ උඩවලව ඡායාරූප වේ.',
      designedBy: 'නිර්මාණය හා සංවර්ධනය',
      studioName: 'RIXORA STUDIO',
      copyright: 'උඩවලව ජාතික වනෝද්‍යාන උපහාර වෙබ් අඩවිය. නිල නොවන වාර්තාමය ඉදිරිපත් කිරීමකි.',
    },
  },
};
