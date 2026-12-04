// The alt text of the small role pictures (lighthouse, wheel, vessels…), shared by the pages that show them.
export const ROLE_ALTS: Record<'en' | 'es', Record<string, string>> = {
  en: {
    lighthouse: 'A lighthouse', wheel: 'A ship’s wheel', vessels: 'A tug and a sailboat', logbook: 'A logbook',
    seal: 'A wax seal', channel: 'A narrow channel between two quays',
    crew: 'Two crew members on deck and a third place left empty', approve: 'A signature with a check mark',
  },
  es: {
    lighthouse: 'Un faro', wheel: 'Un timón de barco', vessels: 'Un remolcador y un velero', logbook: 'Un cuaderno de bitácora',
    seal: 'Un sello de lacre', channel: 'Un canal angosto entre dos muelles',
    crew: 'Dos tripulantes en cubierta y un tercer lugar vacío', approve: 'Una firma con una tilde',
  },
};
