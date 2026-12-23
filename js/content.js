/* =====================================================================
   CONTENT
   Everything the page shows is set in this file. Change text between the
   quotes, save, upload. Nothing else needs to be touched.

   VIDEOS: every video block has the same three fields.
     youtube: "3gT9ZNgu-jg"        the 11 characters after "v=" in a YouTube link
     file:    "media/clip.mp4"     a file you put into the media folder
     poster:  "media/clip.jpg"     still image shown before playing (for YouTube: save the video's
                                   thumbnail into media/thumbs/ so the page does not have to ask YouTube for it)
   Fill in youtube OR file. Leave both empty and the frame stays empty.

   LOOPS (system cards): a fourth field for a short silent clip that plays by itself while it is on screen.
     loop:    "media/loops/locomotion.mp4"   6 to 10 seconds, no sound, about 1 to 3 MB
   With a loop set, youtube or file becomes the full clip behind a "Full clip" button on the loop.
   Add a poster too: it shows while the loop loads, and to visitors who switched animations off.

   RED WORDS: put stars around a word or phrase in any text and it is shown in red.
     "The gameplay layer is *C++* with subsystems."
   Use it sparingly, one or two per text; headings and titles do not take it.
   ===================================================================== */

window.SITE = {

  /* true  = empty video frames and the "To fill in" notes are visible (for you).
     false = they are hidden (for visitors). Set to false before you share the link. */
  draft: false,

  /* ---------- Intro ---------- */
  person: {
    name: "Maximilian Tofelde",                               // top left
    mark: "media/brand/obscura-nox-icon.svg",                 // small logo beside the name. Leave empty ("") for the red dot.
    roles: ["Gameplay Programmer", "Technical Animator"],     // the large lines; they shrink by themselves to fit the page
    statement: "Gameplay systems from prototype to polished state.",   // the punchline under the roles
    art: "media/inari-hero.jpg",   // picture behind the headline, fading into the page. Leave empty ("") for the red disc.

    /* About me: sits directly under the headline (there is no separate About section any more). */
    about: [
      "I work where *animation meets code*: the animation graph, the gameplay logic behind it and the tools around both.",
      "At the studio that means *city builders* full of NPCs that have to interact reliably. In my own time it means *horror*, where one character has to feel right in every frame.",
      "I adopt new tools early and keep looking for the *faster workflow*.",
    ],
    /* The list beside it. Each line is ["Label", "Text"]; ["Text"] alone is shown without a label. */
    kit: [
      ["Currently", "Active Fungus Studios GmbH"],
      ["Based", "Leipzig, Germany"],
      ["Engine", "Unreal Engine 5.8 and 5.9"],
      ["Code", "C++, Blueprints, Gameplay Ability System, Rider"],
      ["Animation", "Animation Pipelines, Control Rigs, Sequencer work, fast prototypes"],
      ["Assets", "Blender, Substance Painter, Photoshop, Obsidian, Diversion, Perforce"],
      ["Audio", "Cubase, Nuendo"],
    ],
  },

  showreel: {
    title: "Showreel",
    youtube: "", file: "", poster: "",
    hint: "60 to 90 seconds, best shots first. Set youtube or file for the showreel in js/content.js.",
  },

  /* ---------- Project Inari ---------- */
  inari: {
    title: "Solo Development - Project Inari",                 // shown in the timeline, and as the headline when there is no banner
    jp: "稲荷",
    logo: "media/brand/project-inari-title.svg",              // the game's title, in the intro and on the banner
    banner: "media/inari-banner.jpg",                         // wide picture at the top of the section, with the logo on it. Leave empty ("") for a plain headline.
    lead: "Third-person action horror, set in a Japanese mountain town.",
    text: "I do the design, gameplay code, animation systems and audio myself. The gameplay layer is *C++ parents and subsystems* that talk through *gameplay tags* and interfaces.",
    facts: [
      ["Project", "in development"],
      ["Role", "Generalist"],
      ["Engine", "Unreal Engine 5.9"],
    ],
    gameplay: {
      title: "Project Inari gameplay",
      youtube: "", file: "", poster: "",
      hint: "One continuous take from the showcase map: walk, traverse, draw a weapon, fight. 30 to 45 seconds.",
    },

    /* One entry per system with a clip. Copy a block to add one, delete a block to remove one.
       loop = short silent clip that plays by itself; youtube or file = the full clip (see LOOPS at the top). */
    systems: [
      {
        title: "Locomotion",
        text: "Walk, sprint, crouch, slide and quick turn in one *C++ component*, with speeds per direction and an *Animation Blueprint* tuned so the feet stay planted.",
        loop: "media/loops/locomotion.mp4", youtube: "", file: "", poster: "media/loops/locomotion.jpg",
        hint: "Loop: start, sprint, slide, crouch on one lane. Full clip: the same run with the Rewind Debugger next to the game view.",
      },
      {
        title: "Weapon Animation Layers",
        text: "Each weapon brings its own *linked animation layer*, so a new weapon never touches the body graph. Pistol and bokken are in.",
        loop: "media/loops/weapon-layers.mp4", youtube: "", file: "", poster: "media/loops/weapon-layers.jpg",
        hint: "Loop: switch between pistol and bokken while moving. Full clip: the same with the linked layer class visible.",
      },
      {
        title: "Traversal / Interaction",
        text: "Ladders, narrow passages, vaults, push and pull, and doors with locks, all reached through *one interaction pipeline* that draws its prompt on the object.",
        loop: "media/loops/traversal-interaction.mp4", youtube: "", file: "", poster: "media/loops/traversal-interaction.jpg",
        hint: "Loop: a ladder, a narrow passage and one push in a single take. Full clip: add a locked door and an object with two actions.",
      },
      {
        title: "Enemy AI / Combat",
        text: "Villagers notice by sight and sound, then fight as a group: a *combat director* hands out *attack tickets* and ring positions. Poise, hit zones and damage types sit underneath.",
        loop: "media/loops/combat.mp4", youtube: "", file: "", poster: "media/loops/combat.jpg",
        hint: "Loop: a mask shot into a stagger in a group fight. Full clip: sneak past a patrol, get spotted, fight four villagers with the AI debug overlay on.",
      },
      {
        title: "Save System",
        text: "Save slots at save points and *autosave checkpoints* that wait until the player is out of combat and not mid-action. Built on Easy Multi Save; enemies that were killed stay dead after loading.",
        loop: "media/loops/save-system.mp4", youtube: "", file: "", poster: "media/loops/save-system.jpg",
        hint: "Loop: walk through an autosave trigger. Full clip: trigger it mid-fight, show it waiting, then load and show the dead enemy still gone.",
      },
      {
        title: "Inspection / Collectible System",
        text: "Documents, photos and voice messages open an inspection on pickup: turn the object, flip it over and read a transcript. Every find is tracked from *one data table* and filed in the collectibles menu. Inspection runs on Inspection System Pro.",
        loop: "media/loops/inspection.mp4", youtube: "", file: "", poster: "media/loops/inspection.jpg",
        hint: "Loop: pick up a document, flip it, then find it in the collectibles menu. Full clip: add a photo and a voice message.",
      },
    ],

    /* The table under the clips: [system, what it covers, state] */
    more: [
      ["Camera System", "Third-person camera driven by *presets*: framing changes by pushing a preset, with focus, shake, lock-on and a hand-over to cutscene cameras.", "Built"],
      ["Audio Manager", "One subsystem owns music and ambience: crossfades between stage and combat music, stems through *MetaSounds*, ambience layers and ducking.", "Built"],
      ["Bark Manager", "Enemy voice lines from a *data table* with chance, cooldown and priority. A bark can alert nearby enemies, and idle chatter is answered by a second speaker.", "Built"],
      ["Data Driven Content", "Dialogue, monologue and collectible text authored as *CSV* and imported as data tables. Enemies, weapons, hit reactions and impacts are tuned in data assets.", "Data built, story runtime open"],
      ["Localization", "One text pipeline set up for *11 languages*, with one file per language for translators.", "Set up"],
      ["MetaHumans", "The player character is a MetaHuman: body and face run as *separate Animation Blueprints*, and a light rig keeps her and her hair readable in dark scenes.", "In use"],
      ["Unreal Animation Framework", "Moving the character animation to Epic's new, still experimental framework: the graph is evaluated on *worker threads* instead of the game thread, which frees frame time and keeps the setup future-proof.", "In progress"],
      ["Smart Objects", "Enemies and NPCs will find, claim and use *interaction spots* placed in the world, so their behaviour in a scene is set up by placing objects.", "In progress"],
    ],
  },

  /* ---------- Studio work (current) ---------- */
  studio: {
    title: "Professional studio work (Indie)",
    jp: "仕事",
    text: "Currently temporarily employed at Active Fungus Studios GmbH.",
    items: [
      {
        title: "Medieval Frontiers",
        facts: [["Studio", "Active Fungus Studios GmbH"], ["Role", "Technical Animator"]],
        about: "A first-person village builder in a medieval wilderness: settle, farm, craft and keep your people alive.",
        mine: "*Rigs & IK* for the animals, *Control Rigs* for Player/NPCs, authored quest flow and gameplay experience.",   // what YOU built. Shown to visitors.
        todo: "",
        video: { title: "Medieval Frontiers, demo release trailer", youtube: "fYLqwv_LN78", file: "", poster: "media/thumbs/medieval-frontiers.jpg" },
        link: ["Medieval Frontiers on Steam", "https://store.steampowered.com/app/1207360/Medieval_Frontiers/"],
      },
      {
        title: "Prospera",
        facts: [["Studio", "Active Fungus Studios GmbH"], ["Role", "Technical Animator, Gameplay Programmer"]],
        about: "A city builder played in first and third person, set in the Victorian era. You start as a lumberjack and grow a steam-powered city around you.",
        mine: "Building and maintaining the interaction/equipment system based on *GAS*, creating rigs & *animation pipeline* for animators, maintaining & expanding the mount system.",
        todo: "",
        video: { title: "Prospera, gamescom trailer 2026", youtube: "3gT9ZNgu-jg", file: "", poster: "media/thumbs/prospera.jpg" },
        link: ["Prospera on Steam", "https://store.steampowered.com/app/2971410/Prospera/"],
      },
      {
        title: "Permafrost",
        facts: [["Studio", "SpaceRocket Games"], ["Role", "Technical Animator (external contract)"]],
        about: "A survival sandbox in a frozen, post-apocalyptic world, playable alone or in four-player co-op.",
        mine: "Animations for Player/NPCs, created a *pipeline for animators*, built rigs and a *retargeter* for the animal companion.",
        todo: "",
        video: { title: "Permafrost, Early Access launch trailer", youtube: "oJRnCehptEo", file: "", poster: "media/thumbs/permafrost.jpg" },
        link: ["Permafrost on Steam", "https://store.steampowered.com/app/2254990/Permafrost/"],
      },
      {
        title: "Wild Life",
        facts: [["Studio", "Candy Valley Network"], ["Role", "Additional Composer (Freelancer)"]],
        about: "A story-driven open-world action RPG for adults, set on the alien world of Kerpal.",
        mine: "Writing and mixing *music for in-game cutscenes*.",
        todo: "",
        video: { title: "Wild Life, cinematic trailer", youtube: "yVRD-9TwMdw", file: "", poster: "media/thumbs/wild-life.jpg" },
        link: ["", ""],   // ["Wild Life on Steam", "https://store.steampowered.com/app/..."]
      },
    ],
  },
  /* ---------- Music ---------- */
  music: {
    title: "Music",
    jp: "音楽",

    /* Trailer music: a heading, one line of text and the poster wall. */
    trailers: {
      title: "Trailer music (10+ years of professional music work)",
      text: "Selected achievements with placed music in the following campaigns:",
      showTitles: false,   // true = the title is printed under each poster
      /* One block per poster. audio ("media/audio/name.mp3") and link are optional. */
      posters: [
        { title: "Devil May Cry", poster: "media/posters/devil-may-cry.jpg", audio: "", link: "" },
        { title: "The Super Mario Galaxy Movie", poster: "media/posters/super-mario-galaxy.jpg", audio: "", link: "" },
        { title: "X-Men '97", poster: "media/posters/x-men-97.jpg", audio: "", link: "" },
        { title: "John Wick, tenth anniversary", poster: "media/posters/john-wick.jpg", audio: "", link: "" },
        { title: "", poster: "media/posters/campaign-5.jpg", audio: "", link: "" },   // no title is printed on this poster: fill it in
      ],
    },

    /* Band music, shown after the trailer posters. One block per band; copy a block to add one.
       "mine" is an optional line of text, "link" an optional link: ["Listen", "https://..."]. */
    bandsTitle: "Band music (20+ years as live musician & songwriter)",
    bands: [
      {
        title: "Deadlock",
        facts: [["Role", "Guitarist and producer"]],
        video: { title: "Deadlock, Persephone Is Dead (music video)", youtube: "I6SIe1hlWNA", file: "", poster: "media/thumbs/deadlock.jpg" },
        mine: "", link: ["", ""],
      },
      {
        title: "Walking Dead On Broadway",
        facts: [["Role", "Guitarist, writer, producer"]],
        video: { title: "Walking Dead On Broadway, music video", youtube: "xTfB07g_Wf4", file: "", poster: "media/thumbs/walking-dead-on-broadway.jpg" },
        mine: "", link: ["", ""],
      },
      {
        title: "Kanonenfieber",
        facts: [["Role", "Orchestration (selected tracks)"]],
        video: { title: "Kanonenfieber, music video", youtube: "GUXFIl8Hc5w", file: "", poster: "media/thumbs/kanonenfieber.jpg" },
        mine: "", link: ["", ""],
      },
    ],
  },

  /* ---------- Career ---------- */
  career: {
    title: "Career",
    jp: "経歴",
    text: "",
    /* One block per station, newest first. */
    items: [
      {
        period: "2026 – present",
        title: "Gameplay Programmer /  Technical Animator",
        org: "Active Fungus Studios GmbH, Munich (remote)",
      },
      {
        period: "Apr – Aug 2026",
        title: "Java Developer & Oracle Certified Associate (OCA)",
        org: "Java Development with AI Bootcamp, neuefische GmbH",
      },
      {
        period: "2020 – present",
        title: "Unreal Engine Developer",
        org: "Independent, Leipzig",
      },
      {
        period: "2019 – present",
        title: "Composer and Sound Designer, film and game trailers",
        org: "Freelance and Elegy Music",
      },
      {
        period: "2022 – 2025",
        title: "Executive Assistant to Management",
        org: "SK Dienstleistungs- & Verwaltung GmbH",
      },
      {
        period: "2010 – 2021",
        title: "Industrial Mechanic, Work Preparation, Project Purchasing",
        org: "Kirow Ardelt, RailMaint, FläktGroup",
      },
    ],
  },

  /* ---------- Contact ----------
     Shown as icons in the bar at the top of the page: [label, text, link].
     A mailto: link gets the envelope, linkedin.com the "in", instagram.com the camera, anything else a link arrow.
     To use an official icon instead, put the file into media/icons/ and add it as a fourth entry:
     ["Instagram", "@max_tofelde", "https://www.instagram.com/max_tofelde/", "media/icons/instagram.svg"] */
  contact: {
    title: "Contact",
    jp: "連絡先",
    ways: [
      ["Email", "maximilian.tofelde@gmail.com", "mailto:maximilian.tofelde@gmail.com"],
      ["LinkedIn", "Maximilian Tofelde", "https://www.linkedin.com/in/maximilian-tofelde-b841b9215/"],
      ["Instagram", "@max_tofelde", "https://www.instagram.com/max_tofelde/", "media/icons/Instagram_Glyph_White.svg"],
    ],
  },

  footer: {
    logo: "media/brand/obscura-nox-logo.svg", logoAlt: "Obscura Nox",   // studio logo above the footer line. Leave logo empty ("") to hide it.
    copyright: "© 2026 Maximilian Tofelde",
    links: [["Legal notice", "impressum.html"], ["Privacy", "datenschutz.html"]],
  },
};
