// Gemeinsame Quellenangaben des Moduls „Kommunikation“.
// Nur reale, überprüfbare Werke. Inhalte sind eigene Formulierungen (keine längeren wörtlichen Zitate).
import type { ContentMeta, SourceRef } from '../../../../shared/content'

export const STAND = '2026-12'

export const Q = {
  schulzVonThun: { title: 'Schulz von Thun F. (1981) Miteinander reden 1: Störungen und Klärungen. Rowohlt, Reinbek' },
  watzlawick: { title: 'Watzlawick P., Beavin J. H., Jackson D. D. (1969) Menschliche Kommunikation. Formen, Störungen, Paradoxien. Huber, Bern' },
  rosenberg: { title: 'Rosenberg M. B. Gewaltfreie Kommunikation. Eine Sprache des Lebens. Junfermann, Paderborn' },
  rogers1951: { title: 'Rogers C. R. (1951) Client-Centered Therapy. Houghton Mifflin, Boston (dt.: Die klientenzentrierte Gesprächspsychotherapie)' },
  rogers1957: { title: 'Rogers C. R. (1957) The necessary and sufficient conditions of therapeutic personality change. Journal of Consulting Psychology 21(2): 95–103' },
  rogersFarson: { title: 'Rogers C. R., Farson R. E. (1957) Active Listening. Industrial Relations Center, University of Chicago' },
  shannon: { title: 'Shannon C. E., Weaver W. (1949) The Mathematical Theory of Communication. University of Illinois Press, Urbana' },
  freud: { title: 'Freud S. (1923) Das Ich und das Es. Internationaler Psychoanalytischer Verlag, Wien (Herkunft des Schichtenbildes, auf das sich das Eisbergmodell stützt)' },
  hall: { title: 'Hall E. T. (1966) The Hidden Dimension. Doubleday, New York' },
  peplau: { title: 'Peplau H. E. (1952) Interpersonal Relations in Nursing. Putnam, New York' },
  glasl: { title: 'Glasl F. Konfliktmanagement. Ein Handbuch für Führungskräfte, Beraterinnen und Berater. Haupt, Bern / Freies Geistesleben, Stuttgart' },
  nice: { title: 'NICE (2015) Violence and aggression: short-term management in mental health, health and community settings. Guideline NG10', url: 'https://www.nice.org.uk/guidance/ng10' },
  dgppn: { title: 'DGPPN (2018) S3-Leitlinie Verhinderung von Zwang: Prävention und Therapie aggressiven Verhaltens bei Erwachsenen. AWMF-Register 038-022' },
  feil: { title: 'Feil N., de Klerk-Rubin V. Validation. Ein Weg zum Verständnis verwirrter alter Menschen. Ernst Reinhardt, München' },
  kitwood: { title: 'Kitwood T. (1997) Dementia Reconsidered: The Person Comes First. Open University Press, Buckingham (dt.: Demenz. Der person-zentrierte Ansatz im Umgang mit verwirrten Menschen. Huber, Bern)' },
  dnqpDemenz: { title: 'DNQP (2018) Expertenstandard Beziehungsgestaltung in der Pflege von Menschen mit Demenz. Hochschule Osnabrück' },
  who2007: { title: 'WHO Collaborating Centre for Patient Safety Solutions (2007) Communication During Patient Hand-Overs. Patient Safety Solutions Vol. 1, Solution 3' },
  who2010: { title: 'WHO (2010) Framework for Action on Interprofessional Education and Collaborative Practice. World Health Organization, Genf' },
  leonard: { title: 'Leonard M., Graham S., Bonacum D. (2004) The human factor: the critical importance of effective teamwork and communication in providing safe care. Quality and Safety in Health Care 13(Suppl 1): i85–i90' },
  pflbg: { title: 'Pflegeberufegesetz (PflBG) vom 17.07.2017, § 4 Vorbehaltene Tätigkeiten', url: 'https://www.gesetze-im-internet.de/pflbg/__4.html' },
  stgb203: { title: 'Strafgesetzbuch (StGB) § 203 Verletzung von Privatgeheimnissen', url: 'https://www.gesetze-im-internet.de/stgb/__203.html' },
  dazzi: { title: 'Dazzi T., Gribble R., Wessely S., Fear N. T. (2014) Does asking about suicide and related behaviours induce suicidal ideation? What is the evidence? Psychological Medicine 44(16): 3361–3363' },
  icare: { title: 'I care – Pflege. Georg Thieme Verlag, Stuttgart (Kapitel Kommunikation und Beziehungsgestaltung)' }
} satisfies Record<string, SourceRef>

export const meta = (...sources: SourceRef[]): ContentMeta => ({ sources, stand: STAND, status: 'entwurf' })

/** Hinweis, der bei allen Szenarien und Fallbeispielen angezeigt wird. */
export const FIKTIV_HINWEIS = 'Alle Personen, Namen und Situationen sind frei erfunden. Ähnlichkeiten mit realen Personen sind nicht beabsichtigt.'
