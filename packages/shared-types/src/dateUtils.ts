export interface DateOption {
  label: string;          // e.g., "Hoy", "Mañana", "Sáb 30", "Dom 31"
  dateString: string;     // ISO format YYYY-MM-DD
  dayName: string;        // e.g., "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"
  dayNumber: number;      // e.g., 28
  isToday: boolean;
}

export type DatePresetKey = 'hoy' | 'manana' | 'finde';

/**
 * Formatea una fecha JS a string YYYY-MM-DD local
 */
export function formatDateToYYYYMMDD(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Genera una lista de N días contiguos a partir de hoy para el strip horizontal de fechas.
 */
export function generateDateStripOptions(daysCount = 14): DateOption[] {
  const options: DateOption[] = [];
  const today = new Date();
  const daysShort = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  for (let i = 0; i < daysCount; i++) {
    const current = new Date(today);
    current.setDate(today.getDate() + i);

    const dateStr = formatDateToYYYYMMDD(current);
    const dayName = daysShort[current.getDay()];
    const dayNumber = current.getDate();

    let label = `${dayName} ${dayNumber}`;
    if (i === 0) label = 'Hoy';
    else if (i === 1) label = 'Mañana';

    options.push({
      label,
      dateString: dateStr,
      dayName,
      dayNumber,
      isToday: i === 0,
    });
  }

  return options;
}

/**
 * Retorna la fecha YYYY-MM-DD para presets como 'hoy', 'manana' o el sábado de 'finde'.
 */
export function getPresetDateString(preset: DatePresetKey): string {
  const today = new Date();
  if (preset === 'hoy') {
    return formatDateToYYYYMMDD(today);
  }
  if (preset === 'manana') {
    const manana = new Date(today);
    manana.setDate(today.getDate() + 1);
    return formatDateToYYYYMMDD(manana);
  }
  if (preset === 'finde') {
    // Buscar el próximo Sábado (o hoy si es sábado/domingo)
    const currentDay = today.getDay();
    const sabado = new Date(today);
    if (currentDay === 6) {
      // Hoy es Sábado
      return formatDateToYYYYMMDD(sabado);
    } else if (currentDay === 0) {
      // Hoy es Domingo
      return formatDateToYYYYMMDD(sabado);
    } else {
      const daysUntilSabado = 6 - currentDay;
      sabado.setDate(today.getDate() + daysUntilSabado);
      return formatDateToYYYYMMDD(sabado);
    }
  }
  return formatDateToYYYYMMDD(today);
}

/**
 * Formatea horario legible (ej: 18:00 - 20:00 hrs)
 */
export function formatHorario(fechaInicioStr: string, horarioDefecto?: string): string {
  if (horarioDefecto) return horarioDefecto;
  try {
    const d = new Date(fechaInicioStr);
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes} hrs`;
  } catch {
    return horarioDefecto || 'Horario por confirmar';
  }
}
