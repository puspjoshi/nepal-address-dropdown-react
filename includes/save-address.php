<?php
error_reporting(E_ALL);
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *"); 
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require_once 'api.php';

$input = json_decode(file_get_contents("php://input"), true);

$addressApi = new AddressApi();


$res = $addressApi->save_address($input);

echo $res; exit;