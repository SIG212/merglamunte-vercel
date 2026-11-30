<?php
$db_file = 'votes_data.sqlite';

try {
    $db = new PDO("sqlite:" . $db_file);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Creăm tabelul care reține IP-ul și tipul de vot (1 sau -1)
    $db->exec("CREATE TABLE IF NOT EXISTS ip_votes (
        ip TEXT PRIMARY KEY, 
        vote_value INTEGER
    )");

    // Identificăm IP-ul utilizatorului
    $user_ip = $_SERVER['REMOTE_ADDR'];

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $json = file_get_contents('php://input');
        $data = json_decode($json);
        $new_vote = (int)$data->vote; // 1 sau -1

        // Verificăm dacă acest IP a mai votat
        $stmt = $db->prepare("SELECT vote_value FROM ip_votes WHERE ip = :ip");
        $stmt->bindParam(':ip', $user_ip);
        $stmt->execute();
        $existing_vote = $stmt->fetchColumn();

        if ($existing_vote !== false) {
            if ($existing_vote == $new_vote) {
                // Dacă apasă același buton, ștergem votul (anulare)
                $stmt = $db->prepare("DELETE FROM ip_votes WHERE ip = :ip");
                $stmt->bindParam(':ip', $user_ip);
                $stmt->execute();
            } else {
                // Dacă schimbă votul (ex: de la + la -), actualizăm rândul
                $stmt = $db->prepare("UPDATE ip_votes SET vote_value = :vote WHERE ip = :ip");
                $stmt->bindParam(':vote', $new_vote);
                $stmt->bindParam(':ip', $user_ip);
                $stmt->execute();
            }
        } else {
            // Dacă este un IP nou, inserăm votul
            $stmt = $db->prepare("INSERT INTO ip_votes (ip, vote_value) VALUES (:ip, :vote)");
            $stmt->bindParam(':ip', $user_ip);
            $stmt->bindParam(':vote', $new_vote);
            $stmt->execute();
        }
    }

    // Calculăm totalul: suma tuturor valorilor din coloana vote_value
    $total = $db->query("SELECT SUM(vote_value) FROM ip_votes")->fetchColumn();
    
    // Returnăm totalul (dacă e gol, returnăm 0)
    echo json_encode(['count' => (int)$total]);

} catch(PDOException $e) {
    echo json_encode(['error' => $e->getMessage()]);
}
?>