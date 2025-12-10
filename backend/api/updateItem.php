<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: *");

include "../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);

$id          = $data["id"];
$name        = $data["name"];
$category    = $data["category"];
$quantity    = $data["quantity"];
$expire_date = $data["expire_date"];

$sql = "UPDATE items SET 
        name='$name',
        category='$category',
        quantity='$quantity',
        expire_date='$expire_date'
        WHERE id='$id'";

if ($conn->query($sql)) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}
?>
