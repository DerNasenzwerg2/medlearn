import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import {
  LayoutDashboard, Bone, HeartPulse, Microscope, GraduationCap, MessagesSquare, Pill, Siren, HandHeart,
  Stethoscope, Layers, ClipboardCheck, Library, NotebookPen, ChartNoAxesColumn, Settings, type LucideIcon
} from 'lucide-react'
import type { ModuleId } from '@shared/api'

export interface ModuleDef {
  id: ModuleId
  label: string
  icon: LucideIcon
  /** 'ready' = im aktuellen Release enthalten, 'planned' = als „in Entwicklung“ gekennzeichnet */
  status: 'ready' | 'planned'
  /** Fachbereich in der Wissensübersicht (Topic-Präfix für die Statistik) */
  domain?: string
  component?: LazyExoticComponent<ComponentType>
  /** Kurzbeschreibung des geplanten Umfangs für noch nicht verfügbare Module */
  planned?: string[]
}

export const MODULES: ModuleDef[] = [
  { id: 'dashboard', label: 'Übersicht', icon: LayoutDashboard, status: 'ready', component: lazy(() => import('./dashboard')) },
  { id: 'anatomie', label: 'Anatomie', icon: Bone, status: 'ready', domain: 'anatomie', component: lazy(() => import('./anatomie')) },
  { id: 'physiologie', label: 'Physiologie', icon: HeartPulse, status: 'ready', component: lazy(() => import('./physiologie')), domain: 'physiologie',
    planned: ['Herzzyklus mit synchronem Herz, EKG und Druckkurve', 'Atemmechanik und Gasaustausch', 'Aktionspotenzial und synaptische Übertragung', 'Nierenfunktion, Hormonregulation, Säure-Basen-Haushalt', 'Pausieren, Verlangsamen, schrittweise Ansicht'] },
  { id: 'krankheitslehre', label: 'Krankheitslehre', icon: Microscope, status: 'ready', component: lazy(() => import('./krankheitslehre')), domain: 'krankheitslehre',
    planned: ['14 Fachbereiche mit einheitlicher 13-Punkte-Struktur', 'Verknüpfung mit dem 3D-Atlas (z. B. Versorgungsgebiet beim Myokardinfarkt)', 'Quellen und Aktualitätsstand pro Krankheitsbild'] },
  { id: 'pflegewissenschaft', label: 'Pflegewissenschaft', icon: GraduationCap, status: 'ready', component: lazy(() => import('./pflegewissenschaft')), domain: 'pflegewissenschaft',
    planned: ['Pflegeprozess, SIS, AEDL/ABEDL/ATL', 'Pflegetheorien (Orem, Henderson, Peplau, Antonovsky …)', 'Pflegeplanung anhand von Anamnesen (PESR, SMART)'] },
  { id: 'kommunikation', label: 'Kommunikation', icon: MessagesSquare, status: 'ready', domain: 'kommunikation', component: lazy(() => import('./kommunikation')) },
  { id: 'pharmakologie', label: 'Pharmakologie', icon: Pill, status: 'ready', component: lazy(() => import('./pharmakologie')), domain: 'pharmakologie',
    planned: ['Durchsuchbare Wirkstoffbibliothek', 'Medikamentenquiz und Wirkstoffzuordnung', 'Fiktive Rechenaufgaben (Einheiten, Infusionen), 6-R-Regel'] },
  { id: 'notfall', label: 'Notfallmedizin', icon: Siren, status: 'ready', domain: 'notfall', component: lazy(() => import('./notfall')) },
  { id: 'massnahmen', label: 'Pflegerische Maßnahmen', icon: HandHeart, status: 'ready', component: lazy(() => import('./massnahmen')), domain: 'massnahmen',
    planned: ['Prophylaxen und Expertenstandards (DNQP-Themen)', 'Handlungsschritte in die richtige Reihenfolge bringen'] },
  { id: 'faelle', label: 'Klinische Fallbeispiele', icon: Stethoscope, status: 'ready', component: lazy(() => import('./faelle')), domain: 'faelle',
    planned: ['Stationsfälle (Normalstation, Intensiv, Psychiatrie, Pädiatrie, ambulante Pflege, Altenpflege)', 'Pflegeplanung, Übergabe und Dokumentation im Fallverlauf', 'Bereits verfügbar: 6 Schockraum-Fälle unter Notfallmedizin'] },
  { id: 'karteikarten', label: 'Karteikarten', icon: Layers, status: 'ready', domain: 'karteikarten', component: lazy(() => import('./karteikarten')) },
  { id: 'pruefung', label: 'Prüfungssimulation', icon: ClipboardCheck, status: 'ready', component: lazy(() => import('./pruefung')), domain: 'pruefung',
    planned: ['Kompetenzbereiche I–V nach PflAPrV', 'Schriftlich, mündlich, MC, Freitext, Fallaufgaben', 'Erwartungshorizonte und Musterlösungen'] },
  { id: 'bibliothek', label: 'Lernbibliothek', icon: Library, status: 'ready', component: lazy(() => import('./bibliothek')),
    planned: ['Lokaler Import eigener PDFs und Unterrichtsmaterialien', 'Kategorisierung und Verknüpfung mit Modulen'] },
  { id: 'notizen', label: 'Persönliche Notizen', icon: NotebookPen, status: 'ready', component: lazy(() => import('./notizen')),
    planned: ['Notizen mit Verknüpfung zu Strukturen und Themen'] },
  { id: 'statistik', label: 'Lernstatistik', icon: ChartNoAxesColumn, status: 'ready', component: lazy(() => import('./statistik')) },
  { id: 'einstellungen', label: 'Einstellungen', icon: Settings, status: 'ready', component: lazy(() => import('./einstellungen')) }
]

export const moduleById = (id: ModuleId): ModuleDef => MODULES.find((m) => m.id === id) ?? MODULES[0]
