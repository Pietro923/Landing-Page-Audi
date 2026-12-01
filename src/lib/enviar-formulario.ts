// Envío de formularios al script PHP del hosting (public/enviar.php).
// Con exportación estática no hay servidor de Node: el mail lo manda PHP.

export type TipoFormulario = 'contacto' | 'trabajo' | 'denuncia';

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? '/enviar.php';

// Momento en que se cargó la página: el servidor descarta envíos instantáneos (bots).
const cargadoEn = typeof window === 'undefined' ? 0 : Date.now();

export async function enviarFormulario(
  tipo: TipoFormulario,
  datos: Record<string, string>,
  cv?: File | null,
): Promise<{ ok: boolean; error?: string }> {
  const body = new FormData();
  body.append('tipo', tipo);
  for (const [clave, valor] of Object.entries(datos)) body.append(clave, valor);
  if (cv) body.append('cv', cv);
  // Trampa para bots: las personas no ven este campo y queda vacío.
  body.append('sitio_web', '');
  body.append('t', String(Math.round((Date.now() - cargadoEn) / 1000)));

  try {
    const res = await fetch(ENDPOINT, { method: 'POST', body });
    const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (res.ok && json?.ok) return { ok: true };
    return { ok: false, error: json?.error ?? 'No pudimos enviar el mensaje. Probá de nuevo en unos minutos.' };
  } catch {
    return { ok: false, error: 'No hay conexión con el servidor. Probá de nuevo en unos minutos.' };
  }
}
