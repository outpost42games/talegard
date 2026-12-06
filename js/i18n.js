/* ============================================================================
 * Talegard Cookie-Free Bilingual Dictionary (HU / EN)
 * Persists language choice strictly in localStorage or ?lang= query param.
 * ========================================================================== */
window.TALEGARD_I18N = {
  hu: {
    pageTitle: "Talegard — 1885-ös Vadnyugati Hardcore Text-RP (18+ Zárt Playtest)",
    legalPageTitle: "Talegard — Jogi Információk, Adatkezelés & Licencek",
    navAbout: "A játékról",
    navJoin: "Csatlakozás",
    navDownload: "Letöltés",
    navChangelog: "Változásnapló",
    navFaq: "GYIK",
    navLegal: "Jogi infók",
    heroBadge: "18+ Zárt Playtest • Korlátozott Whitelist",
    heroSubtitle: "1885. október. Amerikai határvidék. Merülj el egy szövegközpontú, többnyelvű, közösségvezérelt vadnyugati szerepjátékban.",
    heroDesc: "A Talegard egy 3D-s, alacsony gépigényű, klasszikus hangulatú text-RP világ, ahol minden cselekedetnek, bűntettnek, bányászott rögnek és kimondott szónak súlya van — valós idejű 4 nyelvű IC fordítással és dedikált Launcherrel.",
    ctaDownload: "Launcher letöltése",
    ctaDiscord: "Discord szerver",
    heroPrivacyNote: "100% sütimentes oldal • Nincs analitika vagy külső követés • EU-alapú adatvédelem",

    aboutTitle: "A Talegard világáról",
    aboutLead: "Hat alappillér, amelyre a zárt playtest épül:",
    pillars: [
      {
        title: "Hardcore Text-RP",
        body: "Mélységi szerepjáték /me, /do, /place 3D jelenetleírásokkal, látható /status állapotokkal és karakterlap-rendszerrel — voice-kaosz nélkül, tiszta történetmeséléssel."
      },
      {
        title: "4 nyelvű valós idejű IC fordítás",
        body: "Magyar (HU), angol (EN), német (DE) és spanyol (ES) játékosok közös világban játszhatnak szerveroldali DeepL IC fordítással, miközben az OOC (/b) és a privát /pm üzenetek soha nem hagyják el a játékszervert."
      },
      {
        title: "1885-ös túlélés és dinamikus időjárás",
        body: "Nappalok és fagyos éjszakák, dinamikus hóesés, éhség, szomjúság, testhőmérséklet, bányászat a Kanyon-bányában, aranymosás, vadászat, horgászat és tábortűznél sütés."
      },
      {
        title: "Alacsony gépigény (2 GB VRAM / 60+ FPS)",
        body: "A játék alapértelmezetten az Alacsony preseten indul, hogy régebbi laptopokon, integrált vagy 2 GB-os GPU-kon és Steam Decken is simán fusson."
      },
      {
        title: "Beépített automata frissítéses Launcher",
        body: "Egyszeri Launcher letöltés után a kliens magától letölti, SHA-256 hash-sel ellenőrzi és atomikusan frissíti a játékot — a beállításaid és naplóid érintetlenül maradnak."
      },
      {
        title: "Titkosított (ENet DTLS) és GDPR-központú",
        body: "Frankfurtban futó EU játékszerver ENet DTLS 1.2+ tanúsítvánnyal, West EU Supabase RLS adatbázissal és átlátható, kötelező helyi Session Chat Loggal."
      }
    ],

    galleryTitle: "Képgaléria",
    galleryLead: "Pillanatképek a Talegard 1885-ös határvidékéről és a kliensről (kattints a nagyításhoz):",

    joinTitle: "Csatlakozás 4 lépésben (Discord Whitelist)",
    joinLead: "A zárt playtest kizárólag 18. életévüket betöltött játékosok számára érhető el, whitelist jóváhagyással.",
    steps: [
      {
        num: "01",
        title: "Talegard Launcher letöltése",
        body: "Töltsd le lent a saját rendszeredhez tartozó Talegard Launchert. Ez egy egyszeri telepítés — magát a játékot már a Launcher tölti le és tartja naprakészen."
      },
      {
        num: "02",
        title: "Fiók regisztrálása a Launcherben",
        body: "Indítsd el a Launchert, regisztrálj érvényes e-mail címmel, fogadd el a 18+ korhatár-nyilatkozatot, az Adatkezelési Tájékoztatót és a Playtest ToS-t, majd erősítsd meg az e-mailedet."
      },
      {
        num: "03",
        title: "Belépés a Discordra és Whitelist kérés",
        body: "Lépj be a hivatalos Discord szerverre, és nyiss egy whitelist ticketet a megadott útmutató alapján (fiókneved és rövid RP bemutatkozás megadásával)."
      },
      {
        num: "04",
        title: "Játék indítása a Launcherből",
        body: "A jóváhagyás után kattints a „Játék indítása” gombra a Launcherben, készítsd el a karakteredet, és csatlakozz a Szerverválasztón keresztül!"
      }
    ],
    joinDiscordBtn: "Discord szerver megnyitása (Whitelist)",

    dlTitle: "Letöltési Központ",
    dlLead: "Válaszd ki az operációs rendszeredet — az oldal automatikusan felkínálja a gépedhez illő fület.",
    dlLatestVersionLabel: "Legfrissebb kiadás:",
    dlReleaseDateLabel: "Kiadás dátuma:",
    dlFileSizeLabel: "Csomag mérete:",
    dlLoading: "Legfrissebb kiadás adatainak lekérése a GitHub Releases API-ból...",
    dlFallbackTitle: "Az első zárt playtest kiadás hamarosan elérhető",
    dlFallbackBody: "A nyilvános Release csomag feltöltése folyamatban van, vagy a GitHub API jelenleg átmenetileg nem érhető el. Nézd meg közvetlenül a kiadási oldalt:",
    dlFallbackBtn: "GitHub Releases megnyitása",
    dlDownloadBtnPrefix: "Talegard Launcher letöltése — ",
    dlPlatformGuides: {
      windows: {
        title: "Windows 10 / 11 telepítési útmutató",
        steps: [
          "Töltsd le a Windows .zip csomagot és csomagold ki egy saját mappába (pl. C:\\Games\\TalegardLauncher\\).",
          "Indítsd el a TalegardLauncher.exe fájlt.",
          "Ha a Windows SmartScreen figyelmeztet az új aláíratlan playtest binárisra: kattints a „További információ” → „Futtatás mindenképp” gombra."
        ]
      },
      linux: {
        title: "Linux (x86_64) telepítési útmutató",
        steps: [
          "Töltsd le és csomagold ki a Linux archívumot egy írható mappába (pl. ~/Games/TalegardLauncher).",
          "Adj futtatási jogot a binárisnak terminálban: chmod +x TalegardLauncher.x86_64",
          "Indítsd el: ./TalegardLauncher.x86_64 (a letöltött játék futtatási jogát a Launcher automatikusan beállítja)."
        ]
      },
      steamos: {
        title: "SteamOS / Steam Deck telepítési útmutató",
        steps: [
          "Válts Desktop Mode-ra (Steam gomb → Power → Switch to Desktop).",
          "Csomagold ki a Linux Launchert pl. a /home/deck/Games/Talegard mappába, és adj +x jogot a binárisnak.",
          "Futtathatod natívan Linuxon, vagy add hozzá Steamhez „Add a Non-Steam Game” opcióval (Gaming Mode-ban az Alacsony grafikai preset 60 FPS körüli futást céloz)."
        ]
      },
      macos: {
        title: "macOS (Apple Silicon / Intel) telepítési útmutató",
        steps: [
          "Töltsd le és csomagold ki a macOS csomagot az Applications vagy egy tetszőleges mappába.",
          "Mivel a zárt playtest build még nem rendelkezik fizetős Apple Developer Notarization aláírással, első indítás előtt futtasd terminálban: xattr -cr TalegardLauncher.app",
          "Alternatívaként: Jobb klikk az alkalmazásra → Megnyitás, vagy Rendszerbeállítások → Adatvédelem és biztonság → „Megnyitás mindenképp”."
        ]
      }
    },
    sysReqTitle: "Rendszerkövetelmények (2 GB VRAM / 60+ FPS Alacsony preset)",
    sysReqHeaders: ["Komponens", "Minimum (Alacsony preset, 60+ FPS cél)", "Ajánlott (Közepes / Magas)"],
    sysReqRows: [
      ["Operációs rendszer", "Windows 10 64-bit, Linux 64-bit, SteamOS 3+, macOS 12+", "Windows 11 / modern Linux 64-bit / macOS 14+"],
      ["Processzor", "4 magos x86_64 CPU (pl. i5-6400 / Ryzen 3 1200)", "6 magos CPU (i5-10400 / Ryzen 5 3600)"],
      ["Memória (RAM)", "8 GB RAM", "16 GB RAM"],
      ["Videokártya (VRAM)", "2 GB VRAM (GTX 950 / RX 460 / Vega 8 / Steam Deck)", "4 GB+ VRAM (GTX 1660 / RX 580 vagy újabb)"],
      ["Tárhely & Hálózat", "2 GB szabad hely • stabil szélessáv (UDP 7777/7778)", "4 GB SSD • vezetékes vagy alacsony pingű kapcsolat"]
    ],

    changelogTitle: "Élő Változásnapló",
    changelogLead: "A legutóbbi publikus kiadások automatikusan a GitHub Releases felületről betöltve:",
    changelogEmpty: "Jelenleg még nincs publikált kiadás — az első zárt playtest verzió megjelenésekor itt automatikusan megjelennek a jegyzetek.",

    faqTitle: "Gyakran Ismételt Kérdések (GYIK)",
    faqs: [
      {
        q: "Milyen erős gép kell a Talegardhoz?",
        a: "A játék alapértelmezetten Alacsony grafikai presettel indul, amely kifejezetten 2 GB VRAM-os régebbi kártyákra, integrált GPU-kra és Steam Deckre van optimalizálva (60+ FPS keret)."
      },
      {
        q: "Miért zárt és 18+ a playtest?",
        a: "A vadnyugati szerepjáték érett, súlyosabb témákat (bűnözés, igazságszolgáltatás, túlélés) is feldolgoz, emellett a zárt playtest alatt szoros közösségi visszajelzéssel finomítjuk a rendszereket."
      },
      {
        q: "Hogyan működik az automata frissítés?",
        a: "Elég egyszer letölteni a Talegard Launchert. Induláskor ellenőrzi a legújabb kiadást, letölti a ZIP csomagot, blokkonként ellenőrzi a SHA-256 lenyomatát, majd biztonságos atomi cserével frissíti a játékot."
      },
      {
        q: "Miért kötelező a helyi Session Chat Log?",
        a: "Minden munkamenetről a saját gépeden készül egy eredeti (DeepL fordítás előtti) szövegnapló a Dokumentumok/Talegard/logs mappába (vagy a Launcherben választott mappába). Így moderációs vitánál vagy RP visszakeresésnél mindig megvan a hiteles helyi nyers napló."
      },
      {
        q: "Lehet streamelni vagy videót/képernyőképet készíteni?",
        a: "Igen! A játékmenet szabadon streamelhető és megosztható, amíg nem hozol nyilvánosságra más játékosokról szóló privát OOC (/b), /pm vagy /report adatokat."
      },
      {
        q: "Hogyan kezelitek a személyes adataimat (GDPR)?",
        a: "Minden szerver és adatbázis az EU-ban (Frankfurt / Írország) fut, szigorú RLS védelemmel és ENet DTLS titkosítással. Ez a weboldal sütiket és követőkódokat egyáltalán nem használ. Önkéntes adattörlés bármikor kérhető e-mailben."
      }
    ],

    legalSummaryTitle: "Jogi Információk és Adatvédelem",
    legalSummaryDesc: "A teljes Adatkezelési Tájékoztató (GDPR), a Playtest Felhasználási Feltételek (ToS) és a Nyílt forráskódú licencek (LICENSES.txt) külön, közvetlenül linkelhető oldalakon olvashatók:",
    legalBtnPrivacy: "Adatkezelési Tájékoztató (GDPR)",
    legalBtnTos: "Playtest Felhasználási Feltételek (ToS)",
    legalBtnLicenses: "Nyílt forráskódú licencek (LICENSES.txt)",
    legalBackHome: "← Vissza a főoldalra",

    legalPageHeading: "Jogi Dokumentáció — Talegard",
    legalPrivacyHeading: "1. Adatkezelési Tájékoztató (GDPR)",
    legalTosHeading: "2. Playtest Felhasználási Feltételek (ToS)",
    legalLicensesHeading: "3. Nyílt forráskódú licencek (LICENSES.txt)",
    legalPrivacyBody: [
      {
        h: "Adatkezelő és Kapcsolat",
        items: [
          "Üzemeltető / Fejlesztő: Outpost 42 Games — Razolit Informatika Kft. — 2113 Erdőkertes, Bíbic utca 10.",
          "Adatvédelmi és adattörlési e-mail: outpost-42-games@tutamail.com",
          "Korhatár: A zárt playtest kizárólag 18. életévüket betöltött személyek számára nyitott."
        ]
      },
      {
        h: "EU Infrastruktúra és Adatbiztonság",
        items: [
          "Adatbázis és Auth: Supabase (West EU – Írország), szigorított Row Level Security (RLS) védelemmel; az e-mail címed kizárólag a saját fiókod és a szerver számára érhető el.",
          "Játékszerver: Oracle Cloud VPS (Frankfurt, EU). A játékos-kapcsolat ENet DTLS 1.2+ tanúsítvánnyal titkosított (7777/UDP).",
          "Munkamenet-token: A 'Maradj bejelentkezve' alapértelmezetten KI van kapcsolva; kikapcsolt állapotban vagy kijelentkezéskor semmilyen belépési token nem marad a lemezre mentve."
        ]
      },
      {
        h: "Chat, DeepL Fordítás és Naplózás",
        items: [
          "DeepL Free API: A szerveroldali fordító kizárólag IC szövegeket (beszéd, /me, /do, /place, /status, /setdesc, Hirdetőfal, /ad) továbbít fordításra; a cache bejegyzések 30 nap után automatikusan törlődnek.",
          "A közeli OOC (/b) üzenetek és a privát admin /pm üzenetek SOHA nem kerülnek kiküldésre a DeepL API-nak.",
          "Kötelező helyi Session Chat Log: A kliens a saját gépeden naplózza az eredeti (DeepL előtti) szövegeket; a visszavont üzenetek [VISSZAVONVA] jelöléssel maradnak a naplóban.",
          "Hirdetőfal (author_real): A névtelen/illegális hirdetések valódi szerzője moderációs okokból rögzítésre kerül az adminisztrátorok számára."
        ]
      },
      {
        h: "Adattörlés és Megőrzési Idő",
        items: [
          "A playtest lezárását követően legkésőbb 30 napon belül minden felhasználói és karakteradat véglegesen törlésre kerül.",
          "Önkéntes adattörlést bármikor kérhetsz az outpost-42-games@tutamail.com címen (az aktív kitiltások érvényesítéséhez szükséges minimális tiltási rekordok jogos érdek alapján megmaradhatnak)."
        ]
      }
    ],
    legalTosBody: [
      {
        h: "Playtest Feltételek (v1.0)",
        items: [
          "Korhatár: A regisztrációval és használattal igazolod, hogy betöltötted a 18. életévedet.",
          "Rugalmas Playtest Időtartam: A zárt playtest tervezett időtartama kb. 2 hónap, amelyet az üzemeltető előzetes értesítéssel lerövidíthet vagy meghosszabbíthat.",
          "Streamelés és Képernyőképek: A játékmenet szabadon streamelhető és megosztható képernyőképeken/videókon, feltéve hogy más játékosok privát OOC, /pm vagy /report adatai nem kerülnek nyilvánosságra.",
          "Magatartás és Moderáció: Tilos a csalás, a hálózati/biztonsági megkerülés, valamint más játékosok személyes adatainak nyilvános közzététele. Az üzemeltető a playtest alatt jogosult a whitelist visszavonására szabályszegés esetén."
        ]
      }
    ],

    footerCopy: "© 2026 Outpost 42 Games — Razolit Informatika Kft. — 2113 Erdőkertes, Bíbic utca 10.",
    footerContact: "Kapcsolat & GDPR adattörlés: outpost-42-games@tutamail.com",
    footerNoCookies: "Ez a weboldal nem használ sütiket (cookies) és nem továbbít adatot harmadik fél nyomkövetőknek."
  },

  en: {
    pageTitle: "Talegard — 1885 Wild West Hardcore Text-RP (18+ Closed Playtest)",
    legalPageTitle: "Talegard — Legal Information, Privacy & Licenses",
    navAbout: "About",
    navJoin: "How to Join",
    navDownload: "Download",
    navChangelog: "Changelog",
    navFaq: "FAQ",
    navLegal: "Legal",
    heroBadge: "18+ Closed Playtest • Limited Whitelist",
    heroSubtitle: "October 1885. The American Frontier. Immerse yourself in a text-first, multilingual, community-driven Wild West roleplay world.",
    heroDesc: "Talegard is a lightweight 3D text-RP world built for low-spec hardware where every action, crime, mined nugget, and spoken word carries weight — powered by real-time 4-language IC translation and a dedicated Launcher.",
    ctaDownload: "Download Launcher",
    ctaDiscord: "Discord Server",
    heroPrivacyNote: "100% cookie-free site • Zero analytics or external trackers • EU-based data protection",

    aboutTitle: "About Talegard",
    aboutLead: "Six core pillars behind the closed playtest:",
    pillars: [
      {
        title: "Hardcore Text-RP",
        body: "Deep roleplay with /me, /do, /place 3D scene notes, visible /status tags, and character sheets — pure storytelling without voice chaos."
      },
      {
        title: "4-Language Real-Time IC Translation",
        body: "Hungarian (HU), English (EN), German (DE), and Spanish (ES) players share the same frontier via server-side DeepL IC translation, while OOC (/b) and private /pm never leave the game server."
      },
      {
        title: "1885 Survival & Dynamic Weather",
        body: "Day/night cycles, dynamic snowfall, hunger, thirst, body warmth, canyon mining, gold panning, hunting, fishing, and campfire cooking."
      },
      {
        title: "Low Hardware Footprint (2 GB VRAM / 60+ FPS)",
        body: "Defaults to the Low graphics preset out of the box so older laptops, 2 GB GPUs, and Steam Deck run smoothly."
      },
      {
        title: "Dedicated Auto-Updating Launcher",
        body: "Download the Launcher once — it automatically fetches updates, verifies SHA-256 checksums, and performs safe atomic upgrades without touching your settings or logs."
      },
      {
        title: "Encrypted (ENet DTLS) & Privacy-First",
        body: "EU game server in Frankfurt with ENet DTLS 1.2+ certificate pinning, West EU Supabase RLS database, and mandatory local Session Chat Logging."
      }
    ],

    galleryTitle: "Gallery",
    galleryLead: "Snapshots from the 1885 frontier and the Talegard Launcher (click any card to enlarge):",

    joinTitle: "Join in 4 Steps (Discord Whitelist)",
    joinLead: "The closed playtest is strictly restricted to players aged 18+ with approved whitelist access.",
    steps: [
      {
        num: "01",
        title: "Download Talegard Launcher",
        body: "Download the Talegard Launcher for your OS below. It is a one-time setup — the Launcher installs and keeps the game client updated automatically."
      },
      {
        num: "02",
        title: "Register Your Account in the Launcher",
        body: "Open the Launcher, register with a valid email, confirm the 18+ age requirement, Privacy Notice, and Playtest ToS, and verify your email."
      },
      {
        num: "03",
        title: "Join Discord & Request Whitelist",
        body: "Enter the official Discord server and open a whitelist ticket following the pinned guide with your account name and short RP introduction."
      },
      {
        num: "04",
        title: "Launch the Game",
        body: "Once approved, click “Launch Game” inside the Launcher, create your character, and connect via the Server Browser!"
      }
    ],
    joinDiscordBtn: "Open Discord Server (Whitelist)",

    dlTitle: "Download Center",
    dlLead: "Select your operating system — the matching tab for your device is selected automatically.",
    dlLatestVersionLabel: "Latest Release:",
    dlReleaseDateLabel: "Released:",
    dlFileSizeLabel: "Package Size:",
    dlLoading: "Fetching latest release metadata from GitHub Releases API...",
    dlFallbackTitle: "First closed playtest release coming soon",
    dlFallbackBody: "The first public release package is being prepared, or the GitHub API is temporarily unavailable. Check the releases page directly:",
    dlFallbackBtn: "Open GitHub Releases",
    dlDownloadBtnPrefix: "Download Talegard Launcher — ",
    dlPlatformGuides: {
      windows: {
        title: "Windows 10 / 11 Install Guide",
        steps: [
          "Download the Windows .zip archive and extract it into its own folder (e.g. C:\\Games\\TalegardLauncher\\).",
          "Run TalegardLauncher.exe.",
          "If Windows SmartScreen warns about an unsigned playtest binary, click “More info” → “Run anyway”."
        ]
      },
      linux: {
        title: "Linux (x86_64) Install Guide",
        steps: [
          "Download and extract the Linux archive into a writable directory (e.g. ~/Games/TalegardLauncher).",
          "Make the binary executable: chmod +x TalegardLauncher.x86_64",
          "Launch via ./TalegardLauncher.x86_64 (the Launcher automatically sets +x permissions on downloaded game updates)."
        ]
      },
      steamos: {
        title: "SteamOS / Steam Deck Install Guide",
        steps: [
          "Switch to Desktop Mode (Steam button → Power → Switch to Desktop).",
          "Extract the Linux Launcher into e.g. /home/deck/Games/Talegard and mark it executable (+x).",
          "Run natively or add it via Steam → “Add a Non-Steam Game” (Low default preset targets smooth 60 FPS in Gaming Mode)."
        ]
      },
      macos: {
        title: "macOS (Apple Silicon / Intel) Install Guide",
        steps: [
          "Download and extract the macOS package into Applications or a local folder.",
          "Because closed playtest builds are not yet Apple-notarized, clear quarantine before first run: xattr -cr TalegardLauncher.app",
          "Alternatively: Right-click the app → Open, or System Settings → Privacy & Security → “Open Anyway”."
        ]
      }
    },
    sysReqTitle: "System Requirements (2 GB VRAM / 60+ FPS Low Preset)",
    sysReqHeaders: ["Component", "Minimum (Low Preset, 60+ FPS Target)", "Recommended (Medium / High)"],
    sysReqRows: [
      ["Operating System", "Windows 10 64-bit, Linux 64-bit, SteamOS 3+, macOS 12+", "Windows 11 / Modern Linux 64-bit / macOS 14+"],
      ["Processor", "Quad-core x86_64 CPU (e.g. i5-6400 / Ryzen 3 1200)", "6-core CPU (i5-10400 / Ryzen 5 3600)"],
      ["Memory (RAM)", "8 GB RAM", "16 GB RAM"],
      ["Graphics (VRAM)", "2 GB VRAM (GTX 950 / RX 460 / Vega 8 / Steam Deck)", "4 GB+ VRAM (GTX 1660 / RX 580 or newer)"],
      ["Storage & Network", "2 GB free space • stable broadband (UDP 7777/7778)", "4 GB SSD • wired or low-latency connection"]
    ],

    changelogTitle: "Live Changelog",
    changelogLead: "Recent public releases loaded live from GitHub Releases:",
    changelogEmpty: "No published releases yet — release notes will appear here automatically once the first closed playtest build is live.",

    faqTitle: "Frequently Asked Questions (FAQ)",
    faqs: [
      {
        q: "What hardware do I need to run Talegard?",
        a: "The game defaults to the Low graphics preset, tuned specifically for 2 GB VRAM GPUs, integrated graphics, older laptops, and Steam Deck targeting 60+ FPS."
      },
      {
        q: "Why is this a closed 18+ playtest?",
        a: "Wild West roleplay covers mature frontier themes (crime, law enforcement, survival), and a closed whitelist lets us refine gameplay systems closely with testers."
      },
      {
        q: "How does the auto-updater work?",
        a: "You only download the Talegard Launcher once. On launch, it checks the latest manifest, downloads the game archive, verifies its SHA-256 hash chunk-by-chunk, and atomically swaps the game directory."
      },
      {
        q: "Why is the local Session Chat Log mandatory?",
        a: "Each session writes raw, pre-translation IC and OOC logs locally to Documents/Talegard/logs (or your custom folder set in the Launcher) so you always retain an accurate record for moderation or RP review."
      },
      {
        q: "Can I stream or share screenshots/videos?",
        a: "Yes! Streaming and screenshots are permitted as long as you do not expose other players' private OOC (/b), /pm, or /report information."
      },
      {
        q: "How is my personal data protected (GDPR)?",
        a: "All servers and databases operate within the EU (Frankfurt / Ireland) using strict RLS and ENet DTLS encryption. This website uses zero cookies and zero third-party trackers. Voluntary erasure can be requested anytime by email."
      }
    ],

    legalSummaryTitle: "Legal Information & Privacy",
    legalSummaryDesc: "Read the full GDPR Privacy Notice, Playtest Terms of Service (ToS), and Third-Party Open Source Licenses (LICENSES.txt) via direct anchor links:",
    legalBtnPrivacy: "Privacy Notice (GDPR)",
    legalBtnTos: "Playtest Terms of Service (ToS)",
    legalBtnLicenses: "Open Source Licenses (LICENSES.txt)",
    legalBackHome: "← Back to Home",

    legalPageHeading: "Legal Documentation — Talegard",
    legalPrivacyHeading: "1. Privacy Notice (GDPR)",
    legalTosHeading: "2. Playtest Terms of Service (ToS)",
    legalLicensesHeading: "3. Open Source Licenses (LICENSES.txt)",
    legalPrivacyBody: [
      {
        h: "Data Controller & Contact",
        items: [
          "Operator / Developer: Outpost 42 Games — Razolit Informatika Kft. — 2113 Erdőkertes, Bíbic utca 10.",
          "Privacy & Erasure Contact: outpost-42-games@tutamail.com",
          "Age Requirement: This closed playtest is strictly restricted to users aged 18 and older."
        ]
      },
      {
        h: "EU Infrastructure & Security",
        items: [
          "Database & Auth: Supabase (West EU – Ireland) with strict Row Level Security; your email address is readable only by your own account and the dedicated server.",
          "Game Server: Oracle Cloud VPS (Frankfurt, EU), secured via ENet DTLS 1.2+ certificate pinning (7777/UDP).",
          "Client Session Tokens: 'Keep me signed in' defaults to OFF; when unchecked or upon sign-out, no access/refresh tokens are saved on disk."
        ]
      },
      {
        h: "Chat, DeepL Translation & Logging",
        items: [
          "DeepL Free API: Server-side translation is used only for IC dialogue, /me, /do, /place, /status, /setdesc, Notice Board, and /ad (30-day cache TTL).",
          "Proximity OOC (/b) and private admin /pm messages are NEVER sent to the DeepL API.",
          "Mandatory Local Session Log: Stored locally with original pre-DeepL text and [VISSZAVONVA] (recalled) markers.",
          "Notice Board Moderation: Anonymous/illegal notices retain author_real for server moderation."
        ]
      },
      {
        h: "Erasure & Retention",
        items: [
          "All user and character data will be permanently deleted within 30 days after the playtest concludes.",
          "You may request voluntary data erasure at any time via outpost-42-games@tutamail.com (minimal ban records required to enforce active bans may be retained under legitimate interest)."
        ]
      }
    ],
    legalTosBody: [
      {
        h: "Playtest Terms (v1.0)",
        items: [
          "Age Requirement: By registering and participating, you confirm that you are at least 18 years old.",
          "Flexible Playtest Duration: Planned playtest duration is approx. 2 months, subject to shortening or extension by the operator with prior notice.",
          "Streaming & Screenshots: Permitted provided other players' private OOC, /pm, or /report data is not exposed.",
          "Conduct & Moderation: Cheating, bypassing security/access controls, or publishing other players' private information is prohibited. The operator may revoke whitelist access upon rule violations."
        ]
      }
    ],

    footerCopy: "© 2026 Outpost 42 Games — Razolit Informatika Kft. — 2113 Erdőkertes, Bíbic utca 10.",
    footerContact: "Contact & GDPR Erasure: outpost-42-games@tutamail.com",
    footerNoCookies: "This website uses zero cookies and sends no data to third-party trackers."
  }
};
