<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: *");

include "../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (empty($data["name"]) || empty($data["category"]) || empty($data["quantity"]) || empty($data["expire_date"])) {
    echo json_encode(["status" => "error", "message" => "All fields are required"]);
    exit;
}

$name        = $data["name"];
$category    = $data["category"];
$quantity    = $data["quantity"];
$expire_date = $data["expire_date"];

$sql = "INSERT INTO items (name, category, quantity, expire_date)
        VALUES ('$name', '$category', '$quantity', '$expire_date')";

if ($conn->query($sql)) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}
?>
