<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

$adminUser = 'admin';
$adminPassword = 's7ven2026';
$productsFile = __DIR__ . DIRECTORY_SEPARATOR . 'products.json';

function send_json($data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (!file_exists($productsFile)) {
        file_put_contents($productsFile, '[]');
    }

    $products = json_decode((string) file_get_contents($productsFile), true);
    send_json(is_array($products) ? $products : []);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    send_json(['ok' => false, 'message' => 'Método não permitido.'], 405);
}

$payload = json_decode((string) file_get_contents('php://input'), true);

if (
    !is_array($payload) ||
    ($payload['username'] ?? '') !== $adminUser ||
    ($payload['password'] ?? '') !== $adminPassword
) {
    send_json(['ok' => false, 'message' => 'Acesso negado.'], 403);
}

$products = $payload['products'] ?? null;

if (!is_array($products)) {
    send_json(['ok' => false, 'message' => 'Catálogo inválido.'], 422);
}

$json = json_encode($products, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

if ($json === false || file_put_contents($productsFile, $json, LOCK_EX) === false) {
    send_json(['ok' => false, 'message' => 'Não foi possível salvar.'], 500);
}

send_json(['ok' => true, 'total' => count($products)]);
