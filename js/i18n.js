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
    heroDesc: "A Talegard egy 3D-s, klasszikus hangulatú vadnyugati text-RP világ, ahol minden döntésnek, cselekedetnek és kimondott szónak súlya van — valós idejű 4 nyelvű játékon belüli fordítással és egyszeri telepítésű Launcherrel.",
    ctaDownload: "Launcher letöltése",
    ctaDiscord: "Discord szerver",
    heroPrivacyNote: "100% sütimentes oldal • Nincs analitika vagy külső követés • Európai adatvédelem",

    aboutTitle: "A Talegard világáról",
    aboutLead: "Hat alappillér, amelyre a zárt playtest épül:",
    pillars: [
      {
        title: "Hardcore Text-RP",
        body: "Mély történetmesélés és valódi szerepjáték (/me, /do, /place 3D jelenetleírásokkal és /status állapotokkal), ahol minden döntésnek és kimondott szónak tartós nyoma marad a világban."
      },
      {
        title: "4 nyelvű valós idejű élmény",
        body: "Magyar (HU), angol (EN), német (DE) és spanyol (ES) játékosok közös világban játszhatnak automatikus játékon belüli fordítással, miközben a privát és OOC beszélgetések érintetlenek maradnak."
      },
      {
        title: "Élő határvidék és túlélés",
        body: "Nappalok és fagyos éjszakák, dinamikus hóesés, éhség, szomjúság, testhőmérséklet, bányászat a hegyi tárnákban, aranymosás, vadászat, horgászat és tábortűznél sütés."
      },
      {
        title: "Barátságos gépigény",
        body: "Régebbi laptopokon és Steam Decken is gördülékenyen fut, az indításkor elérhető könnyített grafikai módnak köszönhetően."
      },
      {
        title: "Egyszerű, automatikus frissítés",
        body: "Elég egyszer letölteni a Talegard Launchert, utána minden játékfrissítést magától intéz — a beállításaid és naplóid érintetlenül maradnak."
      },
      {
        title: "Biztonság és adatvédelem",
        body: "Európai szerverek, sütimentes weboldal és átlátható, játékosbarát adatkezelés — minden részlet tisztán olvasható a külön Jogi és Adatkezelési oldalon."
      }
    ],

    galleryTitle: "Képgaléria",
    galleryLead: "Pillanatképek a Talegard 1885-ös határvidékéről (kattints a nagyításhoz):",

    joinTitle: "Csatlakozás 4 lépésben (Discord Whitelist)",
    joinLead: "A zárt playtest kizárólag 18. életévüket betöltött játékosok számára érhető el, közösségi whitelist jóváhagyással.",
    steps: [
      {
        num: "01",
        title: "Talegard Launcher letöltése",
        body: "Töltsd le lent a saját rendszeredhez tartozó Talegard Launchert. Ez egy egyszeri telepítés — magát a játékot már a Launcher tölti le és tartja naprakészen."
      },
      {
        num: "02",
        title: "Fiók regisztrálása a Launcherben",
        body: "Indítsd el a Launchert, regisztrálj érvényes e-mail címmel, fogadd el a 18+ korhatár-nyilatkozatot, az Adatkezelési Tájékoztatót és a Playtest Feltételeket, majd erősítsd meg az e-mailedet."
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
    dlLoading: "Legfrissebb kiadás adatainak betöltése...",
    dlFallbackTitle: "Az első zárt playtest kiadás hamarosan elérhető",
    dlFallbackBody: "A nyilvános kiadás feltöltése folyamatban van, vagy átmenetileg nem érhető el a kiadási lista. Nézd meg közvetlenül a kiadási oldalt:",
    dlFallbackBtn: "Kiadási oldal megnyitása",
    dlDownloadBtnPrefix: "Talegard Launcher letöltése — ",
    dlPlatformGuides: {
      windows: {
        title: "Windows 10 / 11 telepítési útmutató",
        steps: [
          "Töltsd le a Windows .zip csomagot és csomagold ki egy saját mappába (pl. C:\\Games\\TalegardLauncher\\).",
          "Indítsd el a Talegard-Launcher.exe fájlt.",
          "Ha a Windows SmartScreen figyelmeztet a playtest alkalmazásra: kattints a „További információ” → „Futtatás mindenképp” gombra."
        ]
      },
      linux: {
        title: "Linux (x86_64) telepítési útmutató",
        steps: [
          "Töltsd le és csomagold ki a Linux archívumot egy írható mappába (pl. ~/Games/TalegardLauncher).",
          "Adj futtatási jogot az indítónak terminálban: chmod +x Talegard-Launcher.x86_64",
          "Indítsd el: ./Talegard-Launcher.x86_64 (a letöltött játékot a Launcher automatikusan indíthatóvá teszi)."
        ]
      },
      steamos: {
        title: "SteamOS / Steam Deck telepítési útmutató",
        steps: [
          "Válts Desktop Mode-ra (Steam gomb → Power → Switch to Desktop).",
          "Csomagold ki a Linux Launchert pl. a /home/deck/Games/Talegard mappába, és adj futtatási jogot a Talegard-Launcher.x86_64 fájlnak.",
          "Futtathatod natívan Linuxon, vagy add hozzá Steamhez „Add a Non-Steam Game” opcióval."
        ]
      },
      macos: {
        title: "macOS (Apple Silicon / Intel) telepítési útmutató",
        steps: [
          "Töltsd le és csomagold ki a macOS csomagot az Applications vagy egy tetszőleges mappába.",
          "Első indítás előtt (mivel a zárt playtest kiadás még nem rendelkezik fizetős Apple fejlesztői aláírással) futtasd terminálban: xattr -cr Talegard-Launcher.app",
          "Alternatívaként: Jobb klikk az alkalmazásra → Megnyitás, vagy Rendszerbeállítások → Adatvédelem és biztonság → „Megnyitás mindenképp”."
        ]
      }
    },
    sysReqTitle: "Rendszerkövetelmények",
    sysReqHeaders: ["Komponens", "Minimum (Alacsony preset, 60+ FPS cél)", "Ajánlott (Közepes / Magas)"],
    sysReqRows: [
      ["Operációs rendszer", "Windows 10 64-bit, Linux 64-bit, SteamOS 3+, macOS 12+", "Windows 11 / modern Linux 64-bit / macOS 14+"],
      ["Processzor", "4 magos x86_64 CPU (pl. i5-6400 / Ryzen 3 1200)", "6 magos CPU (i5-10400 / Ryzen 5 3600)"],
      ["Memória (RAM)", "8 GB RAM", "16 GB RAM"],
      ["Videokártya (VRAM)", "2 GB VRAM (GTX 950 / RX 460 / Vega 8 / Steam Deck)", "4 GB+ VRAM (GTX 1660 / RX 580 vagy újabb)"],
      ["Tárhely & Hálózat", "2 GB szabad hely • stabil szélessávú internetkapcsolat", "4 GB SSD • vezetékes vagy alacsony pingű kapcsolat"]
    ],

    changelogTitle: "Élő Változásnapló",
    changelogLead: "A legutóbbi kiadások automatikusan frissülő változáslistája:",
    changelogEmpty: "Jelenleg még nincs publikált kiadás — az első zárt playtest verzió megjelenésekor itt automatikusan megjelennek a jegyzetek.",

    faqTitle: "Gyakran Ismételt Kérdések (GYIK)",
    faqs: [
      {
        q: "Milyen erős gép kell a Talegardhoz?",
        a: "A játék barátságos gépigénnyel készül, alapértelmezetten könnyített grafikai módban indul, így régebbi laptopokon és Steam Decken is gördülékenyen fut. A pontos értékeket fent a Rendszerkövetelmények táblázatban találod."
      },
      {
        q: "Miért zárt és 18+ a playtest?",
        a: "A vadnyugati szerepjáték komolyabb, felnőtt témákat (bűnözés, igazságszolgáltatás, túlélés) is feldolgoz, emellett a zárt playtest alatt a közösség visszajelzéseivel finomítjuk a világot és a rendszereket."
      },
      {
        q: "Hogyan működik az automata frissítés?",
        a: "Elég egyszer letöltened a Talegard Launchert. Indításkor automatikusan ellenőrzi az új verziókat, letölti a frissítést és sértetlenül frissíti a játékot a beállításaid megtartásával."
      },
      {
        q: "Miért készül helyi Session Chat Log?",
        a: "Minden munkamenetről a saját gépeden készül egy eredeti szöveges beszélgetési napló a Dokumentumok/Talegard/logs mappába (vagy a Launcherben választott helyre), hogy szerepjáték-visszaolvasáshoz vagy moderációs kérdésnél mindig meglegyen a pontos jegyzőkönyv."
      },
      {
        q: "Lehet streamelni vagy videót/képernyőképet készíteni?",
        a: "Igen! A játékmenet szabadon streamelhető és megosztható, amíg nem hozol nyilvánosságra más játékosokról szóló privát OOC (/b), /pm vagy /report adatokat."
      },
      {
        q: "Hogyan kezelitek a személyes adataimat?",
        a: "Európai szervereket használunk, ez a weboldal pedig egyáltalán nem alkalmaz sütiket vagy külső nyomkövetőket. Minden részletes tudnivalót és adattörlési lehetőséget megtalálsz a külön Jogi és Adatkezelési oldalon."
      }
    ],

    legalSummaryTitle: "Jogi Információk és Adatvédelem",
    legalSummaryDesc: "A teljes Adatkezelési Tájékoztató (GDPR), a Playtest Felhasználási Feltételek (ToS) és a Nyílt forráskódú licencek külön, közvetlenül linkelhető oldalakon olvashatók:",
    legalBtnPrivacy: "Adatkezelési Tájékoztató (GDPR)",
    legalBtnTos: "Playtest Felhasználási Feltételek (ToS)",
    legalBtnLicenses: "Nyílt forráskódú licencek",
    legalBackHome: "← Vissza a főoldalra",

    legalPageHeading: "Jogi Dokumentáció — Talegard",
    legalPrivacyHeading: "1. Adatkezelési Tájékoztató (GDPR)",
    legalTosHeading: "2. Playtest Felhasználási Feltételek (ToS)",
    legalLicensesHeading: "3. Nyílt forráskódú licencek",
    legalPrivacyBody: [
      {
        h: "Adatkezelő és Kapcsolat",
        items: [
          "Üzemeltető / Fejlesztő: Outpost 42 Games",
          "Adatvédelmi és adattörlési e-mail: outpost-42-games@tutamail.com",
          "Korhatár: A zárt playtest kizárólag 18. életévüket betöltött személyek számára nyitott."
        ]
      },
      {
        h: "Európai Adatkezelés és Biztonság",
        items: [
          "Fiók- és játékadatok: Az Európai Unió területén működő szervereken és adatbázisban tárolva, szigorú jogosultsági elkülönítéssel; az e-mail címed kizárólag a saját fiókod és az üzemeltetés számára hozzáférhető.",
          "Kapcsolatvédelem: A kliens és az európai játékszerver közötti kommunikáció végpontok között titkosított csatornán zajlik.",
          "Munkamenet-kezelés: A „Maradj bejelentkezve” opció alapértelmezetten ki van kapcsolva; kikapcsolt állapotban vagy kijelentkezéskor nem marad belépési token a lemezen."
        ]
      },
      {
        h: "Chat, Valós Idejű Fordítás és Naplózás",
        items: [
          "Automatikus IC fordítás: Kizárólag a szerepjátékos (IC) szövegek kerülnek gépi fordításra, átmeneti gyorsítótárazással (legfeljebb 30 napos megőrzéssel).",
          "Privát és OOC védelem: A közeli OOC (/b) üzenetek és a privát admin /pm beszélgetések soha nem hagyják el a játékszervert és nem kerülnek külső fordítóhoz.",
          "Helyi Session Chat Log: A kliens a saját gépeden őrzi meg a játékmenet nyers szövegét; a visszavont sorok [VISSZAVONVA] jelöléssel kerülnek rögzítésre.",
          "Hirdetőfal moderáció: A névtelen vagy illegális játékon belüli hirdetések valódi szerzője moderációs okokból visszakereshető az adminisztrátorok számára."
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
          "Magatartás és Moderáció: Tilos a csalás, a biztonsági korlátok megkerülése, valamint más játékosok személyes adatainak nyilvános közzététele. Az üzemeltető a playtest alatt jogosult a whitelist visszavonására szabályszegés esetén."
        ]
      }
    ],

    footerCopy: "© 2026 Outpost 42 Games",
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
    heroDesc: "Talegard is a classic-spirited 3D Wild West text-RP world where every choice, deed, and spoken line matters — complete with real-time 4-language in-game translation and a single-setup Launcher.",
    ctaDownload: "Download Launcher",
    ctaDiscord: "Discord Server",
    heroPrivacyNote: "100% cookie-free site • Zero analytics or external trackers • European privacy standards",

    aboutTitle: "About Talegard",
    aboutLead: "Six core pillars behind the closed playtest:",
    pillars: [
      {
        title: "Hardcore Text-RP",
        body: "Deep storytelling and grounded roleplay (/me, /do, /place scene notes, and /status markers) where every decision and spoken word carries lasting weight."
      },
      {
        title: "4-Language Real-Time Experience",
        body: "Hungarian (HU), English (EN), German (DE), and Spanish (ES) players share one living frontier with automatic in-game translation, while private and OOC conversations remain untouched."
      },
      {
        title: "Living Frontier & Survival",
        body: "Sunlight days and freezing nights, dynamic snowfall, hunger, thirst, warmth, mountain mining, gold panning, hunting, fishing, and campfire cooking."
      },
      {
        title: "Friendly Hardware Footprint",
        body: "Runs smoothly on older laptops and Steam Deck out of the box thanks to a lightweight default graphics mode."
      },
      {
        title: "Simple Automatic Updates",
        body: "Download the Talegard Launcher once — from there it fetches and applies every game update automatically while keeping your settings and logs intact."
      },
      {
        title: "Security & Privacy",
        body: "European servers, a zero-cookie website, and transparent data handling — all details are available on the dedicated Legal & Privacy page."
      }
    ],

    galleryTitle: "Gallery",
    galleryLead: "Snapshots from the 1885 frontier of Talegard (click any card to enlarge):",

    joinTitle: "Join in 4 Steps (Discord Whitelist)",
    joinLead: "The closed playtest is strictly restricted to players aged 18+ with approved community whitelist access.",
    steps: [
      {
        num: "01",
        title: "Download Talegard Launcher",
        body: "Download the Talegard Launcher for your OS below. It is a one-time setup — the Launcher installs and keeps the game updated automatically."
      },
      {
        num: "02",
        title: "Register Your Account in the Launcher",
        body: "Open the Launcher, register with a valid email, confirm the 18+ age requirement, Privacy Notice, and Playtest Terms, and verify your email."
      },
      {
        num: "03",
        title: "Join Discord & Request Whitelist",
        body: "Enter the official Discord server and open a whitelist ticket following the pinned guide with your account name and short RP introduction."
      },
      {
        num: "04",
        title: "Launch the Game",
        body: "Once approved, click “Launch Game” inside the Launcher, create your character, and connect through the Server Browser!"
      }
    ],
    joinDiscordBtn: "Open Discord Server (Whitelist)",

    dlTitle: "Download Center",
    dlLead: "Select your operating system — the matching tab for your device is selected automatically.",
    dlLatestVersionLabel: "Latest Release:",
    dlReleaseDateLabel: "Released:",
    dlFileSizeLabel: "Package Size:",
    dlLoading: "Loading latest release details...",
    dlFallbackTitle: "First closed playtest release coming soon",
    dlFallbackBody: "The public release package is being prepared, or the release feed is temporarily unavailable. Check the releases page directly:",
    dlFallbackBtn: "Open Releases Page",
    dlDownloadBtnPrefix: "Download Talegard Launcher — ",
    dlPlatformGuides: {
      windows: {
        title: "Windows 10 / 11 Install Guide",
        steps: [
          "Download the Windows .zip archive and extract it into its own folder (e.g. C:\\Games\\TalegardLauncher\\).",
          "Run Talegard-Launcher.exe.",
          "If Windows SmartScreen warns about an unsigned playtest binary, click “More info” → “Run anyway”."
        ]
      },
      linux: {
        title: "Linux (x86_64) Install Guide",
        steps: [
          "Download and extract the Linux archive into a writable directory (e.g. ~/Games/TalegardLauncher).",
          "Make the launcher executable: chmod +x Talegard-Launcher.x86_64",
          "Launch via ./Talegard-Launcher.x86_64 (downloaded game builds are marked executable automatically)."
        ]
      },
      steamos: {
        title: "SteamOS / Steam Deck Install Guide",
        steps: [
          "Switch to Desktop Mode (Steam button → Power → Switch to Desktop).",
          "Extract the Linux Launcher into e.g. /home/deck/Games/Talegard and mark Talegard-Launcher.x86_64 executable (+x).",
          "Run natively or add it via Steam → “Add a Non-Steam Game”."
        ]
      },
      macos: {
        title: "macOS (Apple Silicon / Intel) Install Guide",
        steps: [
          "Download and extract the macOS package into Applications or a local folder.",
          "Because closed playtest builds are not yet Apple-notarized, clear quarantine before first run: xattr -cr Talegard-Launcher.app",
          "Alternatively: Right-click the app → Open, or System Settings → Privacy & Security → “Open Anyway”."
        ]
      }
    },
    sysReqTitle: "System Requirements",
    sysReqHeaders: ["Component", "Minimum (Low Preset, 60+ FPS Target)", "Recommended (Medium / High)"],
    sysReqRows: [
      ["Operating System", "Windows 10 64-bit, Linux 64-bit, SteamOS 3+, macOS 12+", "Windows 11 / Modern Linux 64-bit / macOS 14+"],
      ["Processor", "Quad-core x86_64 CPU (e.g. i5-6400 / Ryzen 3 1200)", "6-core CPU (i5-10400 / Ryzen 5 3600)"],
      ["Memory (RAM)", "8 GB RAM", "16 GB RAM"],
      ["Graphics (VRAM)", "2 GB VRAM (GTX 950 / RX 460 / Vega 8 / Steam Deck)", "4 GB+ VRAM (GTX 1660 / RX 580 or newer)"],
      ["Storage & Network", "2 GB free space • stable broadband internet connection", "4 GB SSD • wired or low-latency connection"]
    ],

    changelogTitle: "Live Changelog",
    changelogLead: "Recent public releases and player patch notes:",
    changelogEmpty: "No published releases yet — release notes will appear here automatically once the first closed playtest build is live.",

    faqTitle: "Frequently Asked Questions (FAQ)",
    faqs: [
      {
        q: "What hardware do I need to run Talegard?",
        a: "Talegard starts in a lightweight graphics mode out of the box so older laptops and Steam Deck run smoothly. Exact specifications are listed in the System Requirements table above."
      },
      {
        q: "Why is this a closed 18+ playtest?",
        a: "Wild West roleplay explores mature frontier themes (crime, law enforcement, survival), and a closed whitelist lets us refine the world closely with community testers."
      },
      {
        q: "How does the auto-updater work?",
        a: "You only download the Talegard Launcher once. Whenever you open it, the Launcher checks for updates and seamlessly brings your game client up to date while preserving your settings."
      },
      {
        q: "Why is the local Session Chat Log kept?",
        a: "Each session writes raw pre-translation dialogue logs locally to Documents/Talegard/logs (or your chosen folder) so you always retain a faithful record for RP reference or moderation reviews."
      },
      {
        q: "Can I stream or share screenshots/videos?",
        a: "Yes! Streaming and screenshots are welcome as long as you do not expose other players' private OOC (/b), /pm, or /report information."
      },
      {
        q: "How is my personal data protected?",
        a: "We operate on European servers, and this website uses zero cookies or third-party trackers. Full privacy and erasure details are documented on the dedicated Legal & Privacy page."
      }
    ],

    legalSummaryTitle: "Legal Information & Privacy",
    legalSummaryDesc: "Read the full GDPR Privacy Notice, Playtest Terms of Service (ToS), and Third-Party Open Source Licenses via direct anchor links:",
    legalBtnPrivacy: "Privacy Notice (GDPR)",
    legalBtnTos: "Playtest Terms of Service (ToS)",
    legalBtnLicenses: "Open Source Licenses",
    legalBackHome: "← Back to Home",

    legalPageHeading: "Legal Documentation — Talegard",
    legalPrivacyHeading: "1. Privacy Notice (GDPR)",
    legalTosHeading: "2. Playtest Terms of Service (ToS)",
    legalLicensesHeading: "3. Open Source Licenses",
    legalPrivacyBody: [
      {
        h: "Data Controller & Contact",
        items: [
          "Operator / Developer: Outpost 42 Games",
          "Privacy & Erasure Contact: outpost-42-games@tutamail.com",
          "Age Requirement: This closed playtest is strictly restricted to users aged 18 and older."
        ]
      },
      {
        h: "European Hosting & Security",
        items: [
          "Account & Game Data: Stored on European Union servers and databases with strict access isolation; your email address is accessible only to your own account and essential operations.",
          "Transport Protection: Client-to-server traffic uses encrypted end-to-end transport.",
          "Session Persistence: 'Keep me signed in' defaults to OFF; when unchecked or upon sign-out, no session tokens remain saved on disk."
        ]
      },
      {
        h: "Chat, Real-Time Translation & Logging",
        items: [
          "Automatic IC Translation: Only in-character roleplay text is sent for automated translation, using short-lived caching (30 days maximum).",
          "Private & OOC Safeguard: Proximity OOC (/b) and private admin /pm messages never leave the game server for translation.",
          "Local Session Chat Log: Stored locally on your machine with pre-translation text and [VISSZAVONVA] markers for recalled lines.",
          "Notice Board Moderation: Anonymous or illicit in-game notices keep an internal author record for server moderation."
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

    footerCopy: "© 2026 Outpost 42 Games",
    footerContact: "Contact & GDPR Erasure: outpost-42-games@tutamail.com",
    footerNoCookies: "This website uses zero cookies and sends no data to third-party trackers."
  }
};
