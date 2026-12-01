<?php
/**
 * UB Motors: recibe los formularios del sitio (contacto, trabajá con nosotros y
 * denuncias) y los manda por mail.
 *
 * Se sube a la raíz del sitio (public_html) junto con la exportación estática.
 * Para cambiar destinatarios, editar solo el bloque CONFIGURACIÓN.
 */

// ───────────────────────── CONFIGURACIÓN ─────────────────────────

// PRUEBA: los tres formularios llegan a esta casilla. Para producción, poner
// la casilla real de cada uno (por ejemplo contacto@ubmotors.com.ar).
const DESTINOS = [
    'contacto'  => 'jpbonacossa@gmail.com',
    'trabajo'   => 'jpbonacossa@gmail.com',
    'denuncia'  => 'jpbonacossa@gmail.com',
];

// Casilla del dominio desde la que salen los mails (debe existir en el cPanel
// para que no caigan en spam).
const REMITENTE = 'contacto@ubmotors.com.ar';
const REMITENTE_NOMBRE = 'Sitio web UB Motors';

const MAX_ENVIOS_POR_HORA = 6;      // por IP
const MIN_SEGUNDOS = 3;             // tiempo mínimo entre cargar la página y enviar
const MAX_CV_BYTES = 5 * 1024 * 1024;

// ─────────────────────────────────────────────────────────────────

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function responder(int $codigo, array $datos): void
{
    http_response_code($codigo);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit;
}

function limpiar(?string $valor, int $max = 200): string
{
    $valor = trim((string) $valor);
    $valor = str_replace(["\r", "\n", "\0"], ' ', $valor);   // evita inyección de cabeceras
    return mb_substr($valor, 0, $max);
}

function limpiarTexto(?string $valor, int $max = 4000): string
{
    $valor = trim((string) $valor);
    $valor = str_replace("\0", '', $valor);
    return mb_substr($valor, 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    responder(405, ['ok' => false, 'error' => 'Método no permitido.']);
}

// Trampa de bots: el campo oculto debe llegar vacío y no deben enviar al instante.
if (!empty($_POST['sitio_web'])) {
    responder(200, ['ok' => true]);   // se finge éxito para no darle pistas al bot
}
if (isset($_POST['t']) && (int) $_POST['t'] < MIN_SEGUNDOS) {
    responder(429, ['ok' => false, 'error' => 'Esperá unos segundos y volvé a intentar.']);
}

// Límite de envíos por IP, con huella en vez de la IP para no guardar datos personales.
$huella = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? 'x') . 'ubmotors-form');
$archivoLimite = sys_get_temp_dir() . '/ubm_form_' . $huella;
$ahora = time();
$marcas = [];
if (is_file($archivoLimite)) {
    $marcas = array_filter(
        array_map('intval', explode(',', (string) @file_get_contents($archivoLimite))),
        function ($m) use ($ahora) { return $m > $ahora - 3600; }
    );
}
if (count($marcas) >= MAX_ENVIOS_POR_HORA) {
    responder(429, ['ok' => false, 'error' => 'Hiciste muchos envíos seguidos. Probá de nuevo más tarde.']);
}

$tipo = (string) ($_POST['tipo'] ?? '');
if (!isset(DESTINOS[$tipo])) {
    responder(400, ['ok' => false, 'error' => 'Formulario no válido.']);
}

// Campos comunes
$nombre   = limpiar($_POST['nombre'] ?? '', 80);
$apellido = limpiar($_POST['apellido'] ?? '', 80);
$email    = limpiar($_POST['email'] ?? '', 120);
$telefono = limpiar($_POST['telefono'] ?? '', 40);

if ($nombre === '' || $apellido === '' || $telefono === '') {
    responder(422, ['ok' => false, 'error' => 'Completá nombre, apellido y teléfono.']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    responder(422, ['ok' => false, 'error' => 'Ingresá un email válido.']);
}

$lineas = [
    'Nombre'   => $nombre . ' ' . $apellido,
    'Email'    => $email,
    'Teléfono' => $telefono,
];
$adjunto = null;

switch ($tipo) {
    case 'contacto':
        $mensaje = limpiarTexto($_POST['mensaje'] ?? '');
        if ($mensaje === '') {
            responder(422, ['ok' => false, 'error' => 'Escribí tu mensaje.']);
        }
        $asunto = "Contacto web: $nombre $apellido";
        $titulo = 'Nuevo mensaje desde el formulario de contacto';
        $lineas['Mensaje'] = "\n" . $mensaje;
        break;

    case 'denuncia':
        $mensaje = limpiarTexto($_POST['mensaje'] ?? '');
        if ($mensaje === '') {
            responder(422, ['ok' => false, 'error' => 'Escribí el detalle de la denuncia.']);
        }
        $asunto = 'Denuncia recibida desde el sitio web';
        $titulo = 'Nueva denuncia (tratar de forma confidencial)';
        $lineas['Mensaje'] = "\n" . $mensaje;
        break;

    case 'trabajo':
        $asunto = "Postulación web: $nombre $apellido";
        $titulo = 'Nueva postulación desde Trabajá con nosotros';
        $extra = [
            'Estudios secundarios' => limpiar($_POST['estudiosSecundarios'] ?? '', 40),
            'Carrera / título'     => limpiar($_POST['carrera'] ?? '', 120),
            'Nivel de estudios'    => limpiar($_POST['nivelEstudios'] ?? '', 60),
            'Disponibilidad'       => limpiar($_POST['disponibilidad'] ?? '', 60),
            'Sucursal'             => limpiar($_POST['sucursal'] ?? '', 60),
            'Área'                 => limpiar($_POST['area'] ?? '', 60),
        ];
        foreach ($extra as $clave => $valor) {
            $lineas[$clave] = $valor !== '' ? $valor : '-';
        }
        $experiencia = limpiarTexto($_POST['experiencia'] ?? '', 3000);
        $lineas['Experiencia'] = "\n" . ($experiencia !== '' ? $experiencia : '-');

        // CV en PDF (opcional del lado del servidor; el formulario lo pide)
        if (isset($_FILES['cv']) && $_FILES['cv']['error'] !== UPLOAD_ERR_NO_FILE) {
            $cv = $_FILES['cv'];
            if ($cv['error'] !== UPLOAD_ERR_OK || $cv['size'] > MAX_CV_BYTES) {
                responder(422, ['ok' => false, 'error' => 'El CV debe ser un PDF de hasta 5 MB.']);
            }
            $contenido = (string) file_get_contents($cv['tmp_name']);
            if (strncmp($contenido, '%PDF', 4) !== 0) {
                responder(422, ['ok' => false, 'error' => 'El CV debe ser un archivo PDF.']);
            }
            $adjunto = [
                'nombre'    => 'CV-' . preg_replace('/[^A-Za-z0-9_-]+/', '-', "$nombre-$apellido") . '.pdf',
                'contenido' => $contenido,
            ];
        }
        break;
}

// ───────────── Armado del mail (texto UTF-8 + adjunto opcional) ─────────────

$cuerpo = $titulo . "\n" . str_repeat('-', mb_strlen($titulo)) . "\n\n";
foreach ($lineas as $clave => $valor) {
    $cuerpo .= (substr($valor, 0, 1) === "\n") ? "$clave:$valor\n\n" : "$clave: $valor\n";
}
$cuerpo .= "\nEnviado desde ubmotors.com.ar el " . date('d/m/Y H:i') . ".\n";

$asuntoCodificado = '=?UTF-8?B?' . base64_encode($asunto) . '?=';
$remitenteNombre = '=?UTF-8?B?' . base64_encode(REMITENTE_NOMBRE) . '?=';

$cabeceras = [
    'From: ' . $remitenteNombre . ' <' . REMITENTE . '>',
    'Reply-To: ' . $nombre . ' ' . $apellido . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'X-Mailer: ubmotors-form',
];

if ($adjunto === null) {
    $cabeceras[] = 'Content-Type: text/plain; charset=UTF-8';
    $cabeceras[] = 'Content-Transfer-Encoding: base64';
    $mensajeFinal = chunk_split(base64_encode($cuerpo));
} else {
    $limite = 'ubm_' . bin2hex(random_bytes(12));
    $cabeceras[] = 'Content-Type: multipart/mixed; boundary="' . $limite . '"';
    $mensajeFinal =
        "--$limite\r\n" .
        "Content-Type: text/plain; charset=UTF-8\r\n" .
        "Content-Transfer-Encoding: base64\r\n\r\n" .
        chunk_split(base64_encode($cuerpo)) . "\r\n" .
        "--$limite\r\n" .
        'Content-Type: application/pdf; name="' . $adjunto['nombre'] . "\"\r\n" .
        "Content-Transfer-Encoding: base64\r\n" .
        'Content-Disposition: attachment; filename="' . $adjunto['nombre'] . "\"\r\n\r\n" .
        chunk_split(base64_encode($adjunto['contenido'])) . "\r\n" .
        "--$limite--";
}

// -f fija el remitente del sobre (Return-Path) para pasar SPF en la mayoría de los hostings.
$enviado = mail(DESTINOS[$tipo], $asuntoCodificado, $mensajeFinal, implode("\r\n", $cabeceras), '-f' . REMITENTE);

if (!$enviado) {
    responder(500, ['ok' => false, 'error' => 'No pudimos enviar el mensaje. Probá de nuevo en unos minutos.']);
}

$marcas[] = $ahora;
@file_put_contents($archivoLimite, implode(',', $marcas), LOCK_EX);

responder(200, ['ok' => true]);
