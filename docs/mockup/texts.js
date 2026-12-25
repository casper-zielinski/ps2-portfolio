// Texte aus messages/{de,en,pl}.json
const TEXTS = {
 "de": {
  "about": "Ich bin ein leidenschaftlicher Entwickler, der derzeit Mobile Software Development an der FH Joanneum studiert. Meine Reise in der Webentwicklung begann mit einem tiefen Interesse an der Erstellung benutzerfreundlicher und optisch ansprechender Anwendungen.",
  "p": {
   "smartKasse": {
    "title": "SmartKassa",
    "description": "RKSV-konforme Registrierkasse und Fahrtverwaltungssystem für österreichische Taxiunternehmen. Mit JWT-Authentifizierung, Belegausstellung und nativer Mobile App via Capacitor.",
    "details": "Dieses Projekt wurde während eines Praktikums an der FH JOANNEUM entwickelt und ist der Prototyp von „SmartKassa“, dem Produkt unseres Startups Zynqly: ein modernes Kassensystem für Taxis. Es hilft österreichischen Taxiunternehmen, rechtskonform zu bleiben und den Arbeitsalltag zu vereinfachen. Fahrer verwalten ihre Fahrten und stellen Belege über eine native Mobile App aus, während das Backend Authentifizierung und Datenspeicherung übernimmt.",
    "features": [
     "RKSV-konforme Registrierkasse",
     "Fahrtverwaltung für Taxiunternehmen",
     "JWT-Authentifizierung",
     "Belegausstellung",
     "Native Mobile App via Capacitor"
    ]
   },
   "socialMediaApp": {
    "title": "Social Media App mit KI",
    "description": "Interaktive Social-Plattform mit Echtzeit-Posts, Kommentaren, verschachtelten Antworten und Live-Like-Updates. Mit Authentifizierung und Gast-Login",
    "details": "Eine Social-Plattform rund um Echtzeit-Interaktion. Nutzer können posten, kommentieren, in verschachtelten Threads antworten und Likes live aktualisiert sehen – mit Gast-Login zum schnellen Ausprobieren.",
    "features": [
     "Echtzeit-Posts und -Kommentare",
     "Verschachtelte Antworten",
     "Live-Like-Updates",
     "Authentifizierung und Gast-Login"
    ]
   },
   "issueTracker": {
    "title": "Issue Tracker",
    "description": "Projektmanagement-Tool zum Verfolgen von Issues, Bugs und Aufgaben mit Statusverwaltung, Prioritätsstufen und Benutzerzuweisungen",
    "details": "Ein Projektmanagement-Tool zum Nachverfolgen von Arbeit. Issues durchlaufen Status, haben Prioritäten und können Benutzern zugewiesen werden, sodass das Team immer weiß, was offen ist und wer zuständig ist.",
    "features": [
     "Verfolgung von Issues, Bugs und Aufgaben",
     "Statusverwaltung",
     "Prioritätsstufen",
     "Benutzerzuweisungen"
    ]
   },
   "blink": {
    "title": "Blink",
    "description": "Blink ist eine native Android-App, die im Rahmen der Lehrveranstaltung „Mobile Platforms“ (Übung 4) an der FH JOANNEUM entwickelt wurde. Sie zeigt eine moderne Benutzeroberfläche mit Jetpack Compose nach den Prinzipien von Material Design 3.",
    "details": "Blink entstand gemeinsam mit einem Teamkollegen als Projekt für die FH JOANNEUM und ist ein minimalistischer Social-Media-Client, mit dem Nutzer Status-Updates verfassen und zwischen Home, Suche und Account navigieren können. Er nutzt Firebase als Backend und Cloudinary zum Hochladen und Speichern von Bildern – mit Fokus auf eine saubere Compose-Implementierung und UI-Logik.",
    "features": [
     "Vollständig in Jetpack Compose geschrieben (kein XML)",
     "Firebase als Backend",
     "Bild-Upload und -Speicherung mit Cloudinary",
     "Material-3-Komponenten und dynamisches Theming",
     "MVVM-artige Trennung von View und Model"
    ]
   },
   "restaurant": {
    "title": "Taverna Luna",
    "description": "Restaurant-Website mit Online-Speisekarte und Tischreservierung, unterstützt von einer RESTful API, die Reservierungen, Tische und Kunden verwaltet.",
    "details": "Ein Full-Stack-Restaurantverwaltungssystem, aufgeteilt in ein React-Frontend und ein Spring-Boot-Backend. Gäste können die Speisekarte ansehen und einen Tisch reservieren, während die REST-API Reservierungen, Tische und Kunden in einer PostgreSQL-Datenbank speichert.",
    "features": [
     "Online-Speisekarte",
     "Tischreservierung mit Formular und Bestätigungsseite",
     "RESTful API für Reservierungen, Tische und Kunden",
     "Spring Data JPA mit PostgreSQL-Datenbank",
     "Geschichtetes Backend mit Controllern, Services, Repositories und DTOs",
     "Getrennte Repositories für Frontend und Backend"
    ]
   }
  },
  "c": {
   "aiFluencyForBuilders": {
    "title": "AI Fluency for Builders",
    "issuer": "Claude Academy",
    "description": "Dieser Kurs befähigt Builder, KI-Kompetenz zu entwickeln und so Wirkung und Effizienz zu steigern, während sie die Verantwortung für den gesamten Bogen vom Problem bis zur ausgelieferten Lösung behalten. Er behandelt das 4D-Modell (Delegation, Description, Discernment, Diligence), die Stärken und Grenzen aktueller KI, das Schreiben von Abnahmetests vor der ersten Zeile Code, die Übersetzung eines Nutzerbedürfnisses in eine präzise KI-Anweisung, die Bewertung KI-generierter Arbeit anhand von fünf Linsen (Korrektheit, Qualität, Passung, Erfahrung und Verantwortung) sowie die Entscheidung, auszuliefern, zu beheben oder zu stoppen."
   },
   "claudeCode101": {
    "title": "Claude Code 101",
    "issuer": "Claude Academy",
    "description": "Ein agentisches Coding-Tool, das in deinem Terminal läuft. Dieser Kurs behandelt die Grundlagen von Claude Code: die agentische Schleife (Agentic Loop), das Management des Kontextfensters, Tools und Berechtigungen, effektives Prompting mit dem Plan Mode sowie den Workflow Explore → Plan → Code → Commit. Außerdem geht es um CLAUDE.md als dauerhaftes Projektgedächtnis, eigene Subagents, die Integration von MCP-Servern und Hooks für deterministische Kontrolle über Formatierung und Benachrichtigungen."
   },
   "claudeCodeInAction": {
    "title": "Claude Code in Action",
    "issuer": "Claude Academy",
    "description": "Lange, weitgehend selbstständige Claude-Code-Sessions, denen du vertrauen kannst: steuern, konfigurieren, automatisieren und überprüfen. Der Kurs behandelt das Eingrenzen von Aufgaben mit dem Plan Mode, die gezielte Steuerung der Kompaktierung und das Rewind-Menü; das Schreiben einer schlanken CLAUDE.md, das Bündeln wiederkehrender Abläufe als Skills, die Wahl des passenden Permission Mode und das Durchsetzen von Regeln mit Hooks; das Automatisieren wiederkehrender Arbeit mit Cloud-Scheduled-Tasks, dem Headless-Modus, Managed Code Review und der GitHub Action; sowie das Überprüfen unbeaufsichtigter Läufe, das Absichern von Turns über echte Testergebnisse und das Paketieren eines bewährten Setups als Plugin für das ganze Team."
   },
   "ecdlStandard": {
    "title": "ECDL Standard Zertifikat",
    "issuer": "Österreichische Computer Gesellschaft (OCG)",
    "description": "Der ECDL, heute ICDL (International Certification of Digital Literacy), ist ein international anerkanntes Standardzertifikat zum Nachweis grundlegender und praktischer digitaler Kompetenzen. Die Stufe Standard umfasst sieben Module: Computer-Grundlagen, Online-Grundlagen, Textverarbeitung, Tabellenkalkulation, Präsentation, Online Zusammenarbeit und IT Security. Ich habe es am BORG Dreierschützengasse erworben."
   },
   "googleDeveloperProgram": {
    "title": "Google Developer Program: Jetpack Compose Essentials",
    "issuer": "Google Developer Program",
    "description": "Mein Profil im Google Developer Program mit dem Jetpack-Compose-Essentials-Badge. Es wird mit dem Abschluss des Google-Lernpfads zum Erstellen von Android-Benutzeroberflächen mit Jetpack Compose erworben. Neben diesem habe ich auch weitere Badges erhalten, die du auf meinem Profil findest."
   }
  }
 },
 "en": {
  "about": "I'm a passionate developer currently studying Mobile Software Development at FH Joanneum. My journey in web development started with a deep interest in creating user-friendly and visually appealing applications.",
  "p": {
   "smartKasse": {
    "title": "SmartKassa",
    "description": "RKSV-compliant cash register and ride management system for Austrian taxi companies. With JWT authentication, receipt generation, and a native mobile app via Capacitor.",
    "details": "Developed during an internship at FH JOANNEUM, this project is the prototype of \"SmartKassa\", the product of our startup Zynqly: a modern register system for taxis. It helps Austrian taxi companies stay compliant while keeping day-to-day work simple. Drivers manage their rides and issue receipts from a native mobile app, while the backend handles authentication and data storage.",
    "features": [
     "RKSV-compliant cash register",
     "Ride management for taxi companies",
     "JWT authentication",
     "Receipt generation",
     "Native mobile app via Capacitor"
    ]
   },
   "socialMediaApp": {
    "title": "Social Media App with AI",
    "description": "Interactive social platform with real-time posts, comments, nested replies, and live like updates. Features authentication and guest login",
    "details": "A social platform built around real-time interaction. Users can post, comment, reply in nested threads and see likes update live, with a guest login for quickly trying it out.",
    "features": [
     "Real-time posts and comments",
     "Nested replies",
     "Live like updates",
     "Authentication and guest login"
    ]
   },
   "issueTracker": {
    "title": "Issue Tracker",
    "description": "Project management tool for tracking issues, bugs, and tasks with status management, priority levels, and user assignments",
    "details": "A project management tool for keeping track of work. Issues move through statuses, carry priorities and can be assigned to users, so a team always knows what is open and who owns it.",
    "features": [
     "Issue, bug and task tracking",
     "Status management",
     "Priority levels",
     "User assignments"
    ]
   },
   "blink": {
    "title": "Blink",
    "description": "Blink is a native Android app built for the \"Mobile Platforms\" course (Exercise 4) at FH JOANNEUM. It demonstrates a modern user interface built with Jetpack Compose and following the principles of Material Design 3.",
    "details": "Built together with a team colleague as a project for FH JOANNEUM, Blink is a minimalist social media client that lets users write status updates and navigate between Home, Search and Account. It uses Firebase as its backend and Cloudinary to upload and store pictures, with the focus on a clean Compose implementation and UI logic.",
    "features": [
     "Written entirely in Jetpack Compose (no XML)",
     "Firebase as the backend",
     "Picture upload and storage with Cloudinary",
     "Material 3 components and dynamic theming",
     "MVVM-style separation of view and model"
    ]
   },
   "restaurant": {
    "title": "Taverna Luna",
    "description": "Restaurant website with an online menu and table reservations, backed by a RESTful API that manages reservations, tables and customers.",
    "details": "A full-stack restaurant management system split into a React frontend and a Spring Boot backend. Guests can browse the menu and reserve a table, while the REST API stores reservations, tables and customers in a PostgreSQL database.",
    "features": [
     "Online menu",
     "Table reservation with form and confirmation page",
     "RESTful API for reservations, tables and customers",
     "Spring Data JPA with a PostgreSQL database",
     "Layered backend with controllers, services, repositories and DTOs",
     "Separate frontend and backend repositories"
    ]
   }
  },
  "c": {
   "aiFluencyForBuilders": {
    "title": "AI Fluency for Builders",
    "issuer": "Claude Academy",
    "description": "This course enables builders to develop AI fluency and so increase impact and efficiency, while staying true to owning the whole arc from problem to shipped solution. It covers the 4D model (Delegation, Description, Discernment, Diligence), what current AI does well and where it reliably reaches its limits, writing acceptance tests before any code exists, turning a user need into a precise AI instruction, judging AI-generated work through five lenses (correctness, quality, fit, experience and responsibility), and deciding whether to ship, fix or stop."
   },
   "claudeCode101": {
    "title": "Claude Code 101",
    "issuer": "Claude Academy",
    "description": "An agentic coding tool that lives in your terminal. This course covers the fundamentals of Claude Code: the agentic loop, context window management, tools and permissions, effective prompting with Plan Mode, and the Explore → Plan → Code → Commit workflow. It also covers CLAUDE.md for persistent project memory, custom subagents, MCP server integration, and hooks for deterministic control over formatting and notifications."
   },
   "claudeCodeInAction": {
    "title": "Claude Code in Action",
    "issuer": "Claude Academy",
    "description": "Run long, hands-off Claude Code sessions you can trust: steer, configure, automate, and verify. This course covers scoping work with plan mode, directing compaction and using the rewind menu; writing a lean CLAUDE.md, packaging repeated procedures as skills, choosing permission modes and enforcing rules with hooks; automating repeat work with cloud scheduled tasks, headless mode, managed code review and the GitHub action; and verifying unsupervised runs, gating turns on real test results and packaging a trusted setup as a plugin for the whole team."
   },
   "ecdlStandard": {
    "title": "ECDL Standard Certificate",
    "issuer": "Austrian Computer Society (OCG)",
    "description": "The ECDL, now called ICDL (International Certification of Digital Literacy), is an internationally recognised standard certificate that proves basic and practical digital skills. The Standard level covers seven modules: Computer Essentials, Online Essentials, Word Processing, Spreadsheets, Presentation, Online Collaboration and IT Security. I earned it at BORG Dreierschützengasse."
   },
   "googleDeveloperProgram": {
    "title": "Google Developer Program: Jetpack Compose Essentials",
    "issuer": "Google Developer Program",
    "description": "My Google Developer Program profile, featuring the Jetpack Compose Essentials badge. It is earned by completing the Google learning path for building Android user interfaces with Jetpack Compose. Besides this one, I have earned other badges as well, which you can find on my profile."
   }
  }
 },
 "pl": {
  "about": "Jestem pasjonatem programowania, obecnie studiuję Mobile Software Development na FH Joanneum. Moja przygoda z tworzeniem stron internetowych rozpoczęła się od głębokiego zainteresowania tworzeniem przyjaznych użytkownikowi i atrakcyjnych wizualnie aplikacji.",
  "p": {
   "smartKasse": {
    "title": "SmartKassa",
    "description": "Zgodna z RKSV kasa fiskalna i system zarządzania kursami dla austriackich firm taksówkarskich. Z uwierzytelnianiem JWT, generowaniem paragonów i natywną aplikacją mobilną via Capacitor.",
    "details": "Ten projekt powstał podczas praktyk na FH JOANNEUM i jest prototypem „SmartKassa”, produktu naszego startupu Zynqly: nowoczesnego systemu kasowego dla taksówek. Pomaga austriackim firmom taksówkarskim zachować zgodność z przepisami i upraszcza codzienną pracę. Kierowcy zarządzają kursami i wystawiają paragony w natywnej aplikacji mobilnej, a backend obsługuje uwierzytelnianie i przechowywanie danych.",
    "features": [
     "Kasa fiskalna zgodna z RKSV",
     "Zarządzanie kursami dla firm taksówkarskich",
     "Uwierzytelnianie JWT",
     "Generowanie paragonów",
     "Natywna aplikacja mobilna via Capacitor"
    ]
   },
   "socialMediaApp": {
    "title": "Aplikacja mediów społecznościowych z AI",
    "description": "Interaktywna platforma społecznościowa z postami w czasie rzeczywistym, komentarzami, zagnieżdżonymi odpowiedziami i aktualizacjami polubień na żywo. Z uwierzytelnianiem i logowaniem gościa",
    "details": "Platforma społecznościowa oparta na interakcji w czasie rzeczywistym. Użytkownicy mogą publikować posty, komentować, odpowiadać w zagnieżdżonych wątkach i widzieć polubienia na żywo, a logowanie gościa pozwala szybko wypróbować aplikację.",
    "features": [
     "Posty i komentarze w czasie rzeczywistym",
     "Zagnieżdżone odpowiedzi",
     "Aktualizacje polubień na żywo",
     "Uwierzytelnianie i logowanie gościa"
    ]
   },
   "issueTracker": {
    "title": "Tracker problemów",
    "description": "Narzędzie do zarządzania projektami do śledzenia problemów, błędów i zadań z zarządzaniem statusem, poziomami priorytetów i przypisaniami użytkowników",
    "details": "Narzędzie do zarządzania projektami, które pomaga śledzić pracę. Zgłoszenia przechodzą przez statusy, mają priorytety i mogą być przypisane do użytkowników, dzięki czemu zespół wie, co jest otwarte i kto za to odpowiada.",
    "features": [
     "Śledzenie problemów, błędów i zadań",
     "Zarządzanie statusem",
     "Poziomy priorytetów",
     "Przypisania użytkowników"
    ]
   },
   "blink": {
    "title": "Blink",
    "description": "Blink to natywna aplikacja na Androida, stworzona w ramach przedmiotu „Mobile Platforms” (ćwiczenie 4) na FH JOANNEUM. Prezentuje nowoczesny interfejs użytkownika zbudowany w Jetpack Compose, zgodny z zasadami Material Design 3.",
    "details": "Blink powstał wspólnie z kolegą z zespołu jako projekt na FH JOANNEUM i jest minimalistycznym klientem mediów społecznościowych, który pozwala pisać aktualizacje statusu i poruszać się między Home, Wyszukiwaniem i Kontem. Jako backend wykorzystuje Firebase, a do przesyłania i przechowywania zdjęć Cloudinary – z naciskiem na czystą implementację w Compose i logikę interfejsu.",
    "features": [
     "Napisana w całości w Jetpack Compose (bez XML)",
     "Firebase jako backend",
     "Przesyłanie i przechowywanie zdjęć w Cloudinary",
     "Komponenty Material 3 i dynamiczne motywy",
     "Rozdzielenie widoku i modelu w stylu MVVM"
    ]
   },
   "restaurant": {
    "title": "Taverna Luna",
    "description": "Strona restauracji z menu online i rezerwacją stolików, wspierana przez RESTful API zarządzające rezerwacjami, stolikami i klientami.",
    "details": "Pełnostackowy system zarządzania restauracją, podzielony na frontend w React i backend w Spring Boot. Goście mogą przeglądać menu i rezerwować stolik, a REST API zapisuje rezerwacje, stoliki i klientów w bazie danych PostgreSQL.",
    "features": [
     "Menu online",
     "Rezerwacja stolika z formularzem i stroną potwierdzenia",
     "RESTful API dla rezerwacji, stolików i klientów",
     "Spring Data JPA z bazą danych PostgreSQL",
     "Warstwowy backend z kontrolerami, serwisami, repozytoriami i DTO",
     "Oddzielne repozytoria frontendu i backendu"
    ]
   }
  },
  "c": {
   "aiFluencyForBuilders": {
    "title": "AI Fluency for Builders",
    "issuer": "Claude Academy",
    "description": "Ten kurs pozwala builderom rozwijać kompetencje w zakresie AI, a dzięki temu zwiększać wpływ i efektywność, zachowując odpowiedzialność za cały proces od problemu do dostarczonego rozwiązania. Obejmuje model 4D (Delegation, Description, Discernment, Diligence), mocne strony i granice obecnej AI, pisanie testów akceptacyjnych przed powstaniem jakiegokolwiek kodu, przekładanie potrzeb użytkownika na precyzyjne polecenia dla AI, ocenę pracy wygenerowanej przez AI według pięciu perspektyw (poprawność, jakość, dopasowanie, doświadczenie i odpowiedzialność) oraz decyzję: dostarczyć, naprawić czy zatrzymać."
   },
   "claudeCode101": {
    "title": "Claude Code 101",
    "issuer": "Claude Academy",
    "description": "Agentowe narzędzie do programowania, które działa w Twoim terminalu. Kurs obejmuje podstawy Claude Code: pętlę agentową, zarządzanie oknem kontekstu, narzędzia i uprawnienia, skuteczne promptowanie w trybie Plan Mode oraz workflow Explore → Plan → Code → Commit. Omawia także CLAUDE.md jako trwałą pamięć projektu, własne subagenty, integrację serwerów MCP oraz hooki zapewniające deterministyczną kontrolę nad formatowaniem i powiadomieniami."
   },
   "claudeCodeInAction": {
    "title": "Claude Code in Action",
    "issuer": "Claude Academy",
    "description": "Długie, w dużej mierze samodzielne sesje Claude Code, którym możesz zaufać: kieruj, konfiguruj, automatyzuj i weryfikuj. Kurs obejmuje określanie zakresu pracy w trybie Plan Mode, kontrolowanie kompaktowania kontekstu i korzystanie z menu rewind; pisanie zwięzłego pliku CLAUDE.md, pakowanie powtarzalnych procedur jako skills, dobór trybu uprawnień i wymuszanie reguł za pomocą hooków; automatyzację powtarzalnej pracy dzięki zaplanowanym zadaniom w chmurze, trybowi headless, zarządzanemu code review i akcji GitHub; a także weryfikację nienadzorowanych przebiegów, bramkowanie tur na podstawie rzeczywistych wyników testów oraz pakowanie sprawdzonej konfiguracji jako pluginu dla całego zespołu."
   },
   "ecdlStandard": {
    "title": "Certyfikat ECDL Standard",
    "issuer": "Austriackie Towarzystwo Informatyczne (OCG)",
    "description": "ECDL, dziś ICDL (International Certification of Digital Literacy), to międzynarodowo uznawany certyfikat standardowy potwierdzający podstawowe i praktyczne umiejętności cyfrowe. Poziom Standard obejmuje siedem modułów: Podstawy pracy z komputerem, Podstawy pracy w sieci, Przetwarzanie tekstów, Arkusze kalkulacyjne, Prezentacje, Współpraca online i Bezpieczeństwo IT. Zdobyłem go w BORG Dreierschützengasse."
   },
   "googleDeveloperProgram": {
    "title": "Google Developer Program: Jetpack Compose Essentials",
    "issuer": "Google Developer Program",
    "description": "Mój profil w Google Developer Program z odznaką Jetpack Compose Essentials. Zdobywa się ją po ukończeniu ścieżki nauki Google dotyczącej tworzenia interfejsów użytkownika na Androida z Jetpack Compose. Oprócz niej zdobyłem także inne odznaki, które znajdziesz na moim profilu."
   }
  }
 }
};
