import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type AppLanguage = 'en' | 'de';

const LANGUAGE_KEY = 'pl_lang';

const de: Record<string, string> = {
  'Loading PawerLifting…': 'PawerLifting wird geladen…',
  'Training': 'Training', 'Statistics': 'Statistik', 'Advisor': 'Beratung', 'Settings': 'Einstellungen',
  'Private beta': 'Private Beta', 'PawerLifting private beta': 'PawerLifting Private Beta',
  'PawerLifting is currently open to invited testers only.': 'PawerLifting ist derzeit nur für eingeladene Testpersonen verfügbar.',
  'Access password': 'Zugangspasswort', 'Enter beta': 'Beta öffnen', 'Unlock beta': 'Beta freischalten',
  'Incorrect password.': 'Falsches Passwort.', 'Your privacy': 'Deine Privatsphäre',
  'Local first, with a choice for external media.': 'Lokal zuerst – externe Medien nur mit deiner Zustimmung.',
  'Essential storage keeps sign-in, security preferences and local app data working. It cannot be disabled. YouTube execution videos may contact Google only if you allow external media or load an individual video.': 'Technisch notwendiger Speicher ermöglicht Anmeldung, Sicherheitseinstellungen und lokale App-Daten. Er kann nicht deaktiviert werden. YouTube-Videos kontaktieren Google nur, wenn du externe Medien erlaubst oder ein einzelnes Video aktiv lädst.',
  'Privacy policy': 'Datenschutzerklärung', 'Imprint': 'Impressum', 'Only essential': 'Nur notwendige',
  'Allow external media': 'Externe Medien erlauben', 'Privacy settings': 'Datenschutzeinstellungen',
  'Strength training that feels like it belongs to you.': 'Krafttraining, das wirklich zu dir passt.',
  'Plan workouts, track real progress and learn your gym machines in a calm, privacy-minded fitness app built with heart.': 'Plane Workouts, verfolge echte Fortschritte und lerne deine Studiogeräte kennen – in einer ruhigen, datensparsamen Fitness-App mit Herz.',
  'Join the beta': 'Beta testen', 'Meet the creator': 'Über die Entwicklerin', 'Meet Ploppy': 'Lerne Ploppy kennen',
  'Your guide to your healthy body!': 'Dein Begleiter für einen gesunden Körper!',
  'Fitness data stays local': 'Fitnessdaten bleiben lokal', 'Made independently in Germany': 'Unabhängig in Deutschland entwickelt',
  'Train simply': 'Einfach trainieren', 'Fast workout logging': 'Workouts schnell erfassen',
  'Local first': 'Lokal gespeichert', 'Private progress': 'Private Fortschritte',
  'Install anywhere': 'Überall installieren', 'A store-independent PWA': 'Eine Store-unabhängige PWA',
  'Premium features': 'Premium-Funktionen', 'Explore your body': 'Entdecke deinen Körper',
  'Interactive 3D advisor': 'Interaktiver 3D-Berater', 'Plan your rhythm': 'Plane deinen Rhythmus',
  'Training calendar': 'Trainingskalender', 'Behind the app': 'Hinter der App',
  'Built by one person, for people who want less noise.': 'Von einer Person entwickelt – für Menschen, die weniger Ablenkung wollen.',
  'Fitness can support more than fitness.': 'Fitness kann mehr als Fitness unterstützen.',
  'Ready for your next set?': 'Bereit für deinen nächsten Satz?',
  'Help shape PawerLifting while it is still small.': 'Gestalte PawerLifting mit, solange die App noch am Anfang steht.',
  'Neutral or Ploppy mode — your choice': 'Neutraler oder Ploppy-Modus – du entscheidest',
  'Privacy': 'Datenschutz', 'Log in': 'Anmelden', 'Login': 'Anmelden', 'Register': 'Registrieren',
  'Welcome back': 'Willkommen zurück', 'Continue your progress': 'Setze deinen Fortschritt fort',
  'Your training data remains on this device.': 'Deine Trainingsdaten bleiben auf diesem Gerät.',
  'Email': 'E-Mail', 'Password': 'Passwort', 'Forgot password?': 'Passwort vergessen?',
  'Signing in…': 'Anmeldung…', 'Sign in': 'Anmelden', 'Private by design': 'Privat von Anfang an',
  'Create your account': 'Konto erstellen',
  'Authentication and the shared machine catalogue use Firebase. Fitness logs remain local.': 'Firebase wird für die Anmeldung und den gemeinsamen Gerätekatalog verwendet. Trainingsdaten bleiben lokal.',
  'Confirm password': 'Passwort bestätigen', 'Create account': 'Konto erstellen',
  'A verification email will be sent after registration.': 'Nach der Registrierung erhältst du eine Bestätigungs-E-Mail.',
  'I have read the': 'Ich habe die', 'Check your inbox': 'Prüfe dein Postfach',
  'Password recovery': 'Passwort zurücksetzen', 'Reset password': 'Passwort zurücksetzen',
  'Reset link requested': 'Link zum Zurücksetzen angefordert', 'Back to login': 'Zurück zur Anmeldung',
  'Send reset link': 'Link senden', 'Workout': 'Workout', 'New workout': 'Neues Workout',
  'Routines': 'Routinen', 'Community': 'Community', 'News & inspiration': 'News & Inspiration', 'Preview': 'Vorschau',
  'Strong workouts, softer impact.': 'Starke Workouts, positive Wirkung.',
  'We are preparing ways to support local animal shelters together.': 'Wir entwickeln Möglichkeiten, gemeinsam lokale Tierheime zu unterstützen.',
  'Consistency beats intensity.': 'Beständigkeit schlägt Intensität.',
  'A short workout still counts. Add the next one to your calendar.': 'Auch ein kurzes Workout zählt. Plane das nächste direkt im Kalender.',
  'Ready to move?': 'Bereit für Bewegung?', 'You made it!': 'Geschafft!',
  'Start workout': 'Workout starten', 'Continue workout': 'Workout fortsetzen', 'Training in progress': 'Training läuft',
  'End workout': 'Workout beenden', 'Finish workout': 'Workout abschließen', 'Save workout': 'Workout speichern',
  'Add machines': 'Geräte hinzufügen', 'Select Machine': 'Gerät auswählen', 'Choose exercise': 'Übung auswählen',
  'What are you training?': 'Was trainierst du?',
  'Choose one movement so your workout and muscle statistics stay accurate.': 'Wähle eine Bewegung, damit Workout und Muskelstatistik korrekt bleiben.',
  'Muscle focus not specified': 'Muskelfokus nicht angegeben', 'Cancel': 'Abbrechen', 'Add exercise': 'Übung hinzufügen',
  'Add New Set': 'Neuen Satz hinzufügen', 'Reps': 'Wiederholungen', 'Weight': 'Gewicht', 'Set': 'Satz',
  'Confirm': 'Bestätigen', 'Delete': 'Löschen', 'Close': 'Schließen', 'Got it': 'Verstanden',
  'QR machine scan': 'QR-Gerätescan', 'Working feature': 'Funktion verfügbar',
  'Scan. Add. Start your set.': 'Scannen. Hinzufügen. Satz starten.',
  'QR scanning already works in PawerLifting. It can add the correct machine to your active workout in seconds.': 'Der QR-Scan funktioniert bereits in PawerLifting und fügt das richtige Gerät in Sekunden zum aktiven Workout hinzu.',
  'Why is scanning paused?': 'Warum ist der Scan pausiert?',
  'For the feature to work in a real gym, its machines need PawerLifting QR labels connected to the catalogue. That needs support and cooperation from gyms.': 'Damit die Funktion im Studio funktioniert, benötigen die Geräte PawerLifting-QR-Aufkleber, die mit dem Katalog verbunden sind. Dafür braucht es die Unterstützung und Zusammenarbeit der Studios.',
  'Would you use this feature? Please let me know — and tell your gym about PawerLifting. Your interest can help bring QR scanning to your machines.': 'Würdest du diese Funktion nutzen? Gib mir Bescheid und erzähle deinem Studio von PawerLifting. Dein Interesse kann helfen, QR-Scanning an deine Geräte zu bringen.',
  'Workout History': 'Workout-Verlauf', 'Your progress': 'Dein Fortschritt', 'Training sessions': 'Trainingseinheiten',
  'Look back at your workouts, exercises, and trained muscles.': 'Sieh dir deine Workouts, Übungen und trainierten Muskeln an.',
  'Last training sessions': 'Letzte Trainingseinheiten', 'Muscles trained:': 'Trainierte Muskeln:', 'Duration:': 'Dauer:',
  'Workout Details': 'Workout-Details', 'Completed workout': 'Abgeschlossenes Workout', 'Duration': 'Dauer',
  'Exercises': 'Übungen', 'Muscles trained': 'Trainierte Muskeln', 'Workout log': 'Workout-Protokoll',
  'Machines & sets': 'Geräte & Sätze', 'No sets recorded.': 'Keine Sätze erfasst.',
  'No machines were recorded for this workout.': 'Für dieses Workout wurden keine Geräte erfasst.',
  'Saved workout': 'Gespeichertes Workout', 'Workout plan': 'Workout-Plan', 'Routine Details': 'Routinen-Details',
  'My Routines': 'Meine Routinen', 'Create routine': 'Routine erstellen', 'Routine name': 'Name der Routine',
  'Exercise library': 'Übungsbibliothek', 'Browse machines': 'Geräte entdecken', 'Machines': 'Geräte',
  'Find your machine': 'Finde dein Gerät', 'Search by equipment, category or the muscle you want to train.': 'Suche nach Gerät, Kategorie oder dem Muskel, den du trainieren möchtest.',
  'Search machines or muscles': 'Geräte oder Muskeln suchen', 'Categories': 'Kategorien', 'Muscle groups': 'Muskelgruppen',
  'No machines found': 'Keine Geräte gefunden', 'Try another search or muscle filter.': 'Versuche eine andere Suche oder einen anderen Muskelfilter.',
  'Exercise machine': 'Trainingsgerät', 'Choose an exercise': 'Übung auswählen', 'Technique & progress': 'Technik & Fortschritt',
  'Technique guide': 'Technik-Anleitung', 'Watch execution': 'Ausführung ansehen', 'Ready to watch?': 'Bereit für das Video?',
  'Best set over time': 'Bester Satz im Zeitverlauf',
  'Muscle coverage': 'Muskelabdeckung', 'Training balance': 'Trainingsbalance', 'Workout history': 'Workout-Verlauf',
  'Your Stats': 'Deine Statistik', 'Progress worth celebrating': 'Fortschritt, der gefeiert werden darf',
  'Muscle Advisor': 'Muskelberater', 'Premium beta': 'Premium-Beta', 'Unlocked for beta testers': 'Für Beta-Tester freigeschaltet',
  'You have early access while we shape this feature together.': 'Du erhältst frühen Zugriff, während wir diese Funktion gemeinsam entwickeln.',
  'Help for animals': 'Hilfe für Tiere', 'Your training helper': 'Dein Trainingshelfer', 'Train with more context': 'Trainiere mit mehr Überblick',
  'Explore': 'Entdecken', 'Tools for your next workout': 'Tools für dein nächstes Workout', 'Muscle map': 'Muskelkarte',
  'Explore the 3D model': '3D-Modell entdecken', 'Wellbeing log': 'Wohlbefinden protokollieren',
  'Mood & cycle calendar': 'Stimmungs- & Zykluskalender',
  'Keep workout, mood, cycle, and personal notes together.': 'Bewahre Workout, Stimmung, Zyklus und persönliche Notizen gemeinsam auf.',
  'Calendar': 'Kalender', 'Your private rhythm': 'Dein privater Rhythmus', 'Plan gently, train consistently': 'Sanft planen, beständig trainieren',
  'Workouts, mood and cycle notes stay together on this device.': 'Workouts, Stimmung und Zyklusnotizen bleiben gemeinsam auf diesem Gerät.',
  'Log today': 'Heute eintragen', 'Your calendar': 'Dein Kalender', 'Your month at a glance': 'Dein Monat auf einen Blick',
  'Completed': 'Abgeschlossen', 'Planned': 'Geplant', 'Note': 'Notiz', 'Menstruation': 'Menstruation', 'Ovulation': 'Ovulation',
  'How did the day feel?': 'Wie hat sich der Tag angefühlt?', 'Good': 'Gut', 'Neutral': 'Neutral', 'Low': 'Schlecht',
  'Period day': 'Menstruationstag', 'Add this day to the local cycle overview.': 'Diesen Tag zur lokalen Zyklusübersicht hinzufügen.',
  'Workout name': 'Workout-Name', 'Time': 'Uhrzeit', 'Download .ics': '.ics herunterladen', 'Open in Google Calendar': 'In Google Kalender öffnen',
  'Nothing is synced automatically. Only the workout name, date and time are copied. Your mood, cycle data and private note stay local.': 'Nichts wird automatisch synchronisiert. Nur Workout-Name, Datum und Uhrzeit werden übertragen. Stimmung, Zyklusdaten und private Notizen bleiben lokal.',
  'Private note · optional': 'Private Notiz · optional', 'Save day': 'Tag speichern', 'Save': 'Speichern',
  'Cycle overview · optional': 'Zyklusübersicht · optional', 'No cycle start logged yet': 'Noch kein Zyklusbeginn eingetragen',
  'Cycle overview · estimate': 'Zyklusübersicht · Schätzung', 'Next period': 'Nächste Menstruation', 'Last period': 'Letzte Menstruation',
  'Estimate due': 'Schätzung fällig', 'Cycle estimates are approximate and not medical guidance.': 'Zyklusschätzungen sind Näherungswerte und keine medizinische Beratung.',
  'Calendar Settings': 'Kalendereinstellungen', 'Cycle Length (days)': 'Zykluslänge (Tage)', 'Period Length (days)': 'Menstruationsdauer (Tage)',
  'User Area': 'Benutzerbereich', 'Your app, your pace, your data': 'Deine App, dein Tempo, deine Daten',
  'GET STARTED': 'ERSTE SCHRITTE', 'Need a paw?': 'Brauchst du eine Pfote?', 'Your app, your way': 'Deine App, dein Stil',
  'Ploppy shows you the essentials, one small step at a time.': 'Ploppy zeigt dir Schritt für Schritt das Wichtigste.',
  'Review the essentials or adjust how PawerLifting looks and feels.': 'Sieh dir die Grundlagen an oder passe das Aussehen von PawerLifting an.',
  'Start tutorial': 'Tutorial starten', 'Personal': 'Persönlich', 'Your fitness profile': 'Dein Fitnessprofil',
  'Optional details for a more personal experience': 'Optionale Angaben für ein persönlicheres Erlebnis',
  'Local by design.': 'Bewusst lokal.', 'Fitness profile, workouts and statistics are not uploaded to PawerLifting servers.': 'Fitnessprofil, Workouts und Statistiken werden nicht auf PawerLifting-Server hochgeladen.',
  'Privacy & legal': 'Datenschutz & Rechtliches', 'What is stored, where and why': 'Was wo und warum gespeichert wird',
  'Provider and contact information': 'Anbieter- und Kontaktinformationen', 'App & data': 'App & Daten',
  'App update': 'App-Update', 'Update': 'Aktualisieren', 'Checking…': 'Prüfung…', 'Language': 'Sprache',
  'Mascot mode': 'Maskottchen-Modus', 'Show Ploppy throughout the app': 'Ploppy in der gesamten App anzeigen',
  'Use the neutral interface': 'Neutrale Benutzeroberfläche verwenden', 'Local backup': 'Lokale Sicherung',
  'Includes workouts, routines, statistics and your fitness profile.': 'Enthält Workouts, Routinen, Statistiken und dein Fitnessprofil.',
  'Export': 'Exportieren', 'Import': 'Importieren', 'Log out': 'Abmelden', 'Delete account & data': 'Konto & Daten löschen',
  'PAWERLIFTING BASICS': 'PAWERLIFTING GRUNDLAGEN', 'Next': 'Weiter', 'LOCAL PROFILE': 'LOKALES PROFIL',
  'Your fitness basics': 'Deine Fitnessdaten', 'Saved only on this device. Every field is optional.': 'Nur auf diesem Gerät gespeichert. Alle Felder sind optional.',
  'What should we call you?': 'Wie dürfen wir dich nennen?', 'Nickname': 'Spitzname', 'Height in centimetres · optional': 'Größe in Zentimetern · optional',
  'Weight progress': 'Gewichtsverlauf', 'No measurements yet': 'Noch keine Messungen', 'Date': 'Datum', 'Weight (kg)': 'Gewicht (kg)',
  'Update measurement': 'Messung aktualisieren', 'Add measurement': 'Messung hinzufügen', 'Measurements': 'Messungen',
  'Estimated adult BMI': 'Geschätzter BMI für Erwachsene', 'Below reference': 'Unter Referenzbereich', 'Reference range': 'Referenzbereich',
  'Above reference': 'Über Referenzbereich', 'High relative weight': 'Hohes relatives Gewicht', 'under 18.5': 'unter 18,5', '30 or higher': '30 oder höher',
  'BMI compares weight with height. It does not distinguish body fat, muscle, bone structure or fat distribution, and it does not account for every individual health factor. Treat it as a rough reference, not a diagnosis.': 'Der BMI setzt Gewicht und Körpergröße ins Verhältnis. Er unterscheidet nicht zwischen Körperfett, Muskeln, Knochenbau oder Fettverteilung und berücksichtigt nicht alle individuellen Gesundheitsfaktoren. Nutze ihn als groben Richtwert, nicht als Diagnose.',
  'Avoid entering diagnoses, injuries or other medical details. PawerLifting is not a medical app.': 'Trage keine Diagnosen, Verletzungen oder andere medizinische Details ein. PawerLifting ist keine medizinische App.',
  'Save profile': 'Profil speichern', 'Export local data?': 'Lokale Daten exportieren?',
  'This JSON backup contains your local fitness data. Store it somewhere private.': 'Dieses JSON-Backup enthält deine lokalen Fitnessdaten. Bewahre es an einem sicheren Ort auf.',
  'Export backup': 'Backup exportieren', 'Delete account?': 'Konto löschen?', 'This permanently deletes your account and local data.': 'Dadurch werden dein Konto und deine lokalen Daten dauerhaft gelöscht.',
  'Start your workout': 'Starte dein Workout', 'Add your machines': 'Füge deine Geräte hinzu', 'Log without friction': 'Einfach protokollieren',
  'See progress privately': 'Fortschritte privat ansehen', 'Close tutorial': 'Tutorial schließen',
  'Draft — complete and review before publishing': 'Entwurf – vor Veröffentlichung vervollständigen und prüfen',
  'Last updated: 23 August 2026': 'Letzte Aktualisierung: 23. August 2026',
  'Provider': 'Anbieter', 'Contact': 'Kontakt', 'Responsible for content': 'Inhaltlich verantwortlich',
  'Consumer dispute resolution': 'Verbraucherstreitbeilegung', 'Important': 'Wichtig',
  'Scanning...': 'Wird gescannt…', 'No data yet': 'Noch keine Daten', 'Show more': 'Mehr anzeigen', 'Load more': 'Mehr laden',
  'Enter password': 'Passwort eingeben', 'Fitness with a softer edge': 'Fitness mit einer sanfteren Seite',
  'Add machines, choose the exact exercise and record every set without breaking your flow.': 'Füge Geräte hinzu, wähle die genaue Übung und erfasse jeden Satz, ohne deinen Trainingsfluss zu unterbrechen.',
  'Workout history, routines and personal fitness information are stored locally instead of becoming an advertising profile.': 'Workout-Verlauf, Routinen und persönliche Fitnessdaten werden lokal gespeichert, statt zu einem Werbeprofil zu werden.',
  'Install PawerLifting directly from the web, use it like an app and keep essential training features available offline.': 'Installiere PawerLifting direkt aus dem Web, nutze es wie eine App und behalte wichtige Trainingsfunktionen auch offline.',
  'More guidance when you want it.': 'Mehr Unterstützung, wenn du sie möchtest.',
  'Select a muscle and discover the machines and exercises that target it.': 'Wähle einen Muskel und entdecke passende Geräte und Übungen.',
  'Organise workouts, notes and recovery in one calm, personal overview.': 'Organisiere Workouts, Notizen und Erholung in einer ruhigen, persönlichen Übersicht.',
  'PawerLifting is still a small beta. Feedback shapes what gets built next — from smarter exercise guidance to QR support with local gyms.': 'PawerLifting ist noch eine kleine Beta. Dein Feedback entscheidet mit, was als Nächstes entsteht – von intelligenteren Übungsempfehlungen bis zur QR-Unterstützung in lokalen Studios.',
  'Progress with purpose': 'Fortschritt mit Sinn',
  'The long-term plan is to direct a percentage of subscription revenue from premium features to an animal shelter in Germany. The partner and transparent reporting will be announced before paid subscriptions begin.': 'Langfristig soll ein Teil der Abo-Einnahmen aus Premium-Funktionen an ein Tierheim in Deutschland gehen. Partner und transparente Berichte werden vor dem Start kostenpflichtiger Abos bekannt gegeben.',
  'Install app': 'App installieren', 'soon': 'bald', 'Creator of PawerLifting': 'Entwicklerin von PawerLifting',
  'Ploppy, the PawerLifting mascot': 'Ploppy, das PawerLifting-Maskottchen', 'Happy Ploppy': 'Glücklicher Ploppy',
  'PawerLifting features': 'PawerLifting-Funktionen', 'Creator social media': 'Social Media der Entwicklerin',
  'If an account exists for': 'Wenn ein Konto für', 'Firebase will send a password reset link. Please also check your spam folder.': 'existiert, sendet Firebase einen Link zum Zurücksetzen des Passworts. Prüfe bitte auch deinen Spam-Ordner.',
  'Forgot your password?': 'Passwort vergessen?', 'Let’s get you back in.': 'Wir bringen dich wieder zurück.',
  'Enter the email connected to your PawerLifting account. We’ll ask Firebase to send you a secure reset link.': 'Gib die E-Mail-Adresse deines PawerLifting-Kontos ein. Firebase sendet dir einen sicheren Link zum Zurücksetzen.',
  'For your privacy, we do not confirm whether an email is registered.': 'Zum Schutz deiner Privatsphäre bestätigen wir nicht, ob eine E-Mail-Adresse registriert ist.',
  '10+ characters · uppercase · lowercase · number': 'Mind. 10 Zeichen · Großbuchstabe · Kleinbuchstabe · Zahl',
  'Privacy Policy': 'Datenschutzerklärung', 'Your workout shortcuts': 'Deine Workout-Abkürzungen', 'What are routines?': 'Was sind Routinen?',
  'Finish building a workout and save it as a routine.': 'Stelle ein Workout fertig und speichere es als Routine.',
  'User View': 'Benutzeransicht', 'Current best': 'Aktuell bester Wert', 'Personal record': 'Persönlicher Rekord',
  'Period change': 'Veränderung im Zeitraum', 'Getting your latest gains ready': 'Deine aktuellen Fortschritte werden vorbereitet',
  'Every workout adds a little more to your story.': 'Jedes Workout ergänzt deine Geschichte um ein weiteres Stück.',
  'Selected machine': 'Ausgewähltes Gerät', 'Enter Reps': 'Wiederholungen eingeben', 'Enter Reps and Weight': 'Wiederholungen und Gewicht eingeben',
  'Bodyweight': 'Körpergewicht', '3D Advisor': '3D-Berater', 'Interactive muscle map': 'Interaktive Muskelkarte',
  'Tap a muscle to explore': 'Tippe auf einen Muskel', 'Drag to rotate · pinch to zoom': 'Ziehen zum Drehen · mit zwei Fingern zoomen',
  'Reset view': 'Ansicht zurücksetzen', 'Reset View': 'Ansicht zurücksetzen', 'How to use the 3D model': 'So verwendest du das 3D-Modell',
  'still being selected': 'wird noch ausgewählt', 'Show matching machines': 'Passende Geräte anzeigen', '3D Advisor Info': 'Info zum 3D-Berater',
  'This 3D model lets you explore different muscle groups. Tap on a muscle to see what machines are best for training it. You can rotate and zoom using touch gestures.': 'Mit diesem 3D-Modell kannst du verschiedene Muskelgruppen erkunden. Tippe auf einen Muskel, um passende Trainingsgeräte zu sehen. Drehen und Zoomen funktionieren per Touch-Geste.',
  'Open the catalogue to compare every machine that targets': 'Öffne den Katalog, um alle Geräte für',
  'A matching option from your catalogue is': 'Eine passende Option aus deinem Katalog ist',
  'Machine': 'Gerät', 'Loading machine…': 'Gerät wird geladen…', 'exercise options': 'Übungsoptionen',
  'Close video': 'Video schließen', 'Video coming soon': 'Video folgt bald', 'Hide progress': 'Fortschritt ausblenden', 'View progress': 'Fortschritt anzeigen',
  'The video loads only when you choose to play it. YouTube may then share data with Google.': 'Das Video wird erst geladen, wenn du es abspielst. YouTube kann dabei Daten mit Google teilen.',
  'Play here': 'Hier abspielen', 'Open video': 'Video öffnen', 'One point per workout shows your heaviest set. Tap a point to see its weight and reps.': 'Ein Punkt pro Workout zeigt deinen schwersten Satz. Tippe darauf, um Gewicht und Wiederholungen zu sehen.',
  'No workout data for this exercise yet.': 'Für diese Übung gibt es noch keine Workout-Daten.',
  'Search machines, exercises or muscles': 'Geräte, Übungen oder Muskeln suchen', 'found': 'gefunden',
  'Chest': 'Brust', 'Back': 'Rücken', 'Shoulders': 'Schultern', 'Biceps': 'Bizeps', 'Triceps': 'Trizeps',
  'Abs': 'Bauch', 'Core': 'Rumpf', 'Glutes': 'Gesäß', 'Quadriceps': 'Quadrizeps', 'Hamstrings': 'Beinbeuger',
  'Calves': 'Waden', 'Adductors': 'Adduktoren', 'Lower Back': 'Unterer Rücken', 'Full Body': 'Ganzkörper',
  'Day': 'Tag', 'In about': 'In etwa', 'days': 'Tagen', 'Energy, symptoms, a reminder…': 'Energie, Beschwerden, eine Erinnerung…',
  'e.g. Lower body': 'z. B. Unterkörper', 'e.g. 168 cm': 'z. B. 168 cm', 'e.g. 68.5': 'z. B. 68,5',
  'Checking for a new version…': 'Neue Version wird gesucht…', 'You already have the latest version.': 'Du hast bereits die neueste Version.',
  'Updates are available in the installed production app.': 'Updates sind in der installierten Produktions-App verfügbar.',
  'Could not install the update. Please try again.': 'Das Update konnte nicht installiert werden. Bitte versuche es erneut.',
  'Unknown': 'Unbekannt', 'Local development': 'Lokale Entwicklung', 'stored only on this device': 'nur auf diesem Gerät gespeichert',
  'latest': 'aktuell', 'of': 'von', 'Version': 'Version',
  '1. Controller': '1. Verantwortliche Stelle', '2. What stays on your device': '2. Was auf deinem Gerät bleibt',
  '3. Essential device storage': '3. Technisch notwendiger Gerätespeicher', '4. Account and machine catalogue': '4. Konto und Gerätekatalog',
  '5. External media and consent': '5. Externe Medien und Einwilligung', '6. Hosting and technical logs': '6. Hosting und technische Protokolle',
  '7. Your choices': '7. Deine Wahlmöglichkeiten', '8. Your rights': '8. Deine Rechte', '9. Fitness information': '9. Fitnessinformationen',
  'Your workouts, sets, routines, calendar logs, statistics and fitness profile are stored locally. In the installed native app this uses SQLite; in the web app it uses your browser’s IndexedDB. PawerLifting does not intentionally upload this fitness data to its servers.': 'Deine Workouts, Sätze, Routinen, Kalendereinträge, Statistiken und dein Fitnessprofil werden lokal gespeichert. In der installierten nativen App wird dafür SQLite verwendet, in der Web-App die IndexedDB deines Browsers. PawerLifting lädt diese Fitnessdaten nicht absichtlich auf eigene Server hoch.',
  'You can export a JSON backup or delete the local records from User Area. Browser data may be removed by browser or device cleanup, so keep a private backup if the web app is important to you.': 'Du kannst ein JSON-Backup exportieren oder lokale Einträge im Benutzerbereich löschen. Browser- oder Gerätebereinigungen können diese Daten entfernen. Bewahre deshalb ein privates Backup auf, wenn dir die Web-App wichtig ist.',
  'PawerLifting uses localStorage, sessionStorage and IndexedDB where technically necessary to remember privacy and security choices, keep an active workout available, support PWA operation and store local fitness records. These technologies are not used for advertising or cross-site tracking.': 'PawerLifting verwendet localStorage, sessionStorage und IndexedDB, soweit dies technisch nötig ist, um Datenschutz- und Sicherheitseinstellungen zu speichern, ein aktives Workout verfügbar zu halten, den PWA-Betrieb zu ermöglichen und lokale Fitnessdaten zu speichern. Diese Technologien werden nicht für Werbung oder websiteübergreifendes Tracking genutzt.',
  'Firebase Authentication processes the email address, account identifier, authentication metadata and security-related technical information needed to create and protect an account. A verification email is sent after registration. The shared machine catalogue is loaded from Cloud Firestore and is not intended to contain personal workout data.': 'Firebase Authentication verarbeitet E-Mail-Adresse, Konto-ID, Authentifizierungsmetadaten und sicherheitsbezogene technische Informationen, die zum Erstellen und Schützen eines Kontos erforderlich sind. Nach der Registrierung wird eine Bestätigungs-E-Mail gesendet. Der gemeinsame Gerätekatalog wird aus Cloud Firestore geladen und ist nicht für persönliche Workout-Daten vorgesehen.',
  'YouTube execution videos are optional. If external media is refused, the player is not loaded automatically. A user may still explicitly load an individual video. The privacy choice can be changed through “Privacy settings” on the public page. Loading YouTube may disclose the IP address and browser/device information to Google and may create or access device storage.': 'YouTube-Videos zur Übungsausführung sind optional. Wenn externe Medien abgelehnt werden, wird der Player nicht automatisch geladen. Ein einzelnes Video kann weiterhin ausdrücklich geladen werden. Die Auswahl lässt sich über „Datenschutzeinstellungen“ auf der öffentlichen Seite ändern. Beim Laden von YouTube können IP-Adresse sowie Browser- und Geräteinformationen an Google übertragen und Gerätespeicher verwendet werden.',
  'The web app is delivered through Firebase Hosting. In order to deliver and secure the website, the hosting provider may process technical request and log information such as IP address, request time, requested resource, referrer, browser and operating system information.': 'Die Web-App wird über Firebase Hosting bereitgestellt. Zur Auslieferung und Absicherung der Website kann der Hosting-Anbieter technische Anfrage- und Protokolldaten wie IP-Adresse, Anfragezeit, angeforderte Ressource, Referrer sowie Browser- und Betriebssysteminformationen verarbeiten.',
  'Essential storage cannot be disabled through the consent dialog because the selected functions require it. External media can be refused without losing access to the workout log and machine catalogue. Browser storage can also be removed through browser settings, but doing so may erase local fitness records and preferences.': 'Technisch notwendiger Speicher kann im Einwilligungsdialog nicht deaktiviert werden, da die gewählten Funktionen ihn benötigen. Externe Medien können abgelehnt werden, ohne den Zugriff auf Workout-Protokoll und Gerätekatalog zu verlieren. Browserspeicher lässt sich in den Browsereinstellungen löschen; dabei können jedoch lokale Fitnessdaten und Einstellungen verloren gehen.',
  'PawerLifting is a fitness log, not a medical device. Do not enter medical diagnoses or other information you do not need for training.': 'PawerLifting ist ein Fitnessprotokoll und kein Medizinprodukt. Trage keine medizinischen Diagnosen oder andere Informationen ein, die du für dein Training nicht benötigst.',
  'Draft — replace every placeholder before publishing': 'Entwurf – alle Platzhalter vor Veröffentlichung ersetzen',
  'Do not invent details or publish this placeholder. Whether additional information is required depends on how the app is offered and monetised.': 'Keine Angaben erfinden und diese Platzhalter nicht veröffentlichen. Welche weiteren Informationen erforderlich sind, hängt davon ab, wie die App angeboten und monetarisiert wird.',
  'That password does not look right. Please try again.': 'Dieses Passwort ist nicht korrekt. Bitte versuche es erneut.',
  'Enter your email and password.': 'Gib deine E-Mail-Adresse und dein Passwort ein.', 'Too many attempts. Please wait': 'Zu viele Versuche. Bitte warte',
  'seconds and try again.': 'Sekunden und versuche es erneut.', 'Login was not successful. Check your details or reset your password.': 'Die Anmeldung war nicht erfolgreich. Prüfe deine Angaben oder setze dein Passwort zurück.',
  'Signing you in…': 'Anmeldung läuft…', 'Too many requests. Please wait': 'Zu viele Anfragen. Bitte warte',
  'Please enter a valid email address.': 'Bitte gib eine gültige E-Mail-Adresse ein.', 'Too many requests. Please wait a little before trying again.': 'Zu viele Anfragen. Bitte warte kurz und versuche es erneut.',
  'Requesting your reset link…': 'Link zum Zurücksetzen wird angefordert…', 'Use at least 10 characters with uppercase, lowercase and a number.': 'Verwende mindestens 10 Zeichen mit Groß- und Kleinbuchstaben sowie einer Zahl.',
  'Passwords do not match.': 'Die Passwörter stimmen nicht überein.', 'Please read and accept the Privacy Policy to create an account.': 'Bitte lies und akzeptiere die Datenschutzerklärung, um ein Konto zu erstellen.',
  'The account could not be created. Please check your details or try again later.': 'Das Konto konnte nicht erstellt werden. Prüfe deine Angaben oder versuche es später erneut.',
  'Creating your account…': 'Konto wird erstellt…', 'Could not save this day locally. Please try again.': 'Dieser Tag konnte nicht lokal gespeichert werden. Bitte versuche es erneut.',
  'Confirm Delete': 'Löschen bestätigen', 'Are you sure you want to delete this routine?': 'Möchtest du diese Routine wirklich löschen?',
  'Delete Session': 'Trainingseinheit löschen', 'Are you sure you want to delete this session?': 'Möchtest du diese Trainingseinheit wirklich löschen?',
  'Name your routine': 'Routine benennen', 'Are you ready to pump?': 'Bereit fürs Training?', 'Ploppy is ready when you are.': 'Ploppy ist bereit, wenn du es bist.',
  'Start a new workout now?': 'Jetzt ein neues Workout starten?', 'Start Workout': 'Workout starten',
  'Do you want to start a workout based on the routine?': 'Möchtest du ein Workout auf Grundlage dieser Routine starten?',
  'Start Training?': 'Training starten?', 'Start a new training session now?': 'Jetzt eine neue Trainingseinheit starten?',
  'End Training?': 'Training beenden?', 'Do you want to end this training session?': 'Möchtest du diese Trainingseinheit beenden?',
  'Could not export your local data. Please try again.': 'Deine lokalen Daten konnten nicht exportiert werden. Bitte versuche es erneut.',
  'local records.': 'lokale Einträge importiert.', 'Could not import this backup.': 'Dieses Backup konnte nicht importiert werden.',
  'Please log in again, then delete your account.': 'Bitte melde dich erneut an und lösche dann dein Konto.',
  'Could not delete account. Please try again.': 'Das Konto konnte nicht gelöscht werden. Bitte versuche es erneut.',
  'Deleting…': 'Wird gelöscht…', 'Change language': 'Sprache wechseln'
};

const LanguageContext = createContext<{ language: AppLanguage; setLanguage: (language: AppLanguage) => void }>({
  language: 'en', setLanguage: () => undefined,
});

const originals = new WeakMap<Node, string>();
const attributeOriginals = new WeakMap<Element, Record<string, string>>();

const translateText = (value: string, language: AppLanguage) => {
  if (language === 'en') return value;
  const leading = value.match(/^\s*/)?.[0] || '';
  const trailing = value.match(/\s*$/)?.[0] || '';
  const core = value.trim();
  if (!core) return value;
  if (de[core]) return `${leading}${de[core]}${trailing}`;
  let translated = core;
  Object.keys(de).sort((a, b) => b.length - a.length).forEach(key => {
    if (translated.includes(key)) translated = translated.split(key).join(de[key]);
  });
  return `${leading}${translated}${trailing}`;
};

const translateRoot = (root: ParentNode, language: AppLanguage, shadowRoots: ShadowRoot[]) => {
  const rootNode = root as unknown as Node;
  const walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent || ['SCRIPT', 'STYLE'].includes(parent.tagName)) continue;
    const current = node.nodeValue || '';
    const previousOriginal = originals.get(node);
    if (!previousOriginal || (language === 'de' && current !== translateText(previousOriginal, 'de'))) originals.set(node, current);
    const next = language === 'de' ? translateText(originals.get(node) || current, 'de') : (originals.get(node) || current);
    if (current !== next) node.nodeValue = next;
  }
  root.querySelectorAll<HTMLElement>('[placeholder],[title],[aria-label]').forEach(element => {
    const saved = attributeOriginals.get(element) || {};
    ['placeholder', 'title', 'aria-label'].forEach(attribute => {
      const current = element.getAttribute(attribute);
      if (!current) return;
      if (!saved[attribute] || (language === 'de' && current !== translateText(saved[attribute], 'de'))) saved[attribute] = current;
      const next = language === 'de' ? translateText(saved[attribute], 'de') : saved[attribute];
      if (current !== next) element.setAttribute(attribute, next);
    });
    attributeOriginals.set(element, saved);
  });
  root.querySelectorAll<HTMLElement>('*').forEach(element => {
    if (element.shadowRoot) {
      shadowRoots.push(element.shadowRoot);
      translateRoot(element.shadowRoot, language, shadowRoots);
    }
  });
};

const translateDocument = (language: AppLanguage) => {
  const shadowRoots: ShadowRoot[] = [];
  if (!document.body) return shadowRoots;
  document.documentElement.lang = language;
  translateRoot(document.body, language, shadowRoots);
  return shadowRoots;
};

export const LanguageProvider: React.FC = ({ children }) => {
  const saved = window.localStorage.getItem(LANGUAGE_KEY);
  const [language, updateLanguage] = useState<AppLanguage>(saved === 'de' ? 'de' : 'en');
  const setLanguage = useCallback((next: AppLanguage) => {
    window.localStorage.setItem(LANGUAGE_KEY, next);
    updateLanguage(next);
  }, []);

  useEffect(() => {
    const observed = new WeakSet<Node>();
    const observer = new MutationObserver(() => observeAll());
    const observeAll = () => {
      const roots = translateDocument(language);
      [document.body, ...roots].forEach(root => {
        if (!root || observed.has(root)) return;
        observer.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title', 'aria-label'] });
        observed.add(root);
      });
    };
    observeAll();
    return () => observer.disconnect();
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);

