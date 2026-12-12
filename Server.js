<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SILENCIEUX - BanChecker</title>
<style>
body{background:#080808;color:white;font-family:Arial,sans-serif;text-align:center;margin:0;padding:20px}
header{color:#ff2020;font-size:32px;font-weight:bold;letter-spacing:4px;margin:35px 0 8px}
.subtitle{color:#aaa;font-size:13px}
.panel{background:#151515;border:1px solid #a80000;border-radius:15px;padding:25px 18px;margin:35px auto;max-width:420px}
h2{color:#ff3030;font-size:20px}
input{width:100%;padding:15px;margin:12px 0;background:#080808;color:white;border:1px solid #bb1717;border-radius:8px;font-size:16px;box-sizing:border-box}
button{width:100%;padding:15px;background:#d00000;color:white;border:0;border-radius:8px;font-weight:bold;font-size:16px;margin-top:12px}
.secondary{background:#222;border:1px solid #555}
#result{margin-top:20px;line-height:1.6;min-height:40px;font-weight:bold;font-size:20px}
.ban{color:#ff3030}.nonban{color:#4dff88}.unknown{color:#ffcc44}
.info{background:#0d0d0d;border:1px solid #333;border-radius:10px;padding:12px;font-size:13px;color:#bbb;text-align:left;margin-top:20px}
footer{margin-top:45px;color:#666;font-size:12px;line-height:1.6}
</style>
</head>
<body>
<header>SILENCIEUX</header>
<p class="subtitle">WHATSAPP BANCHECKER</p>
<div class="panel">
<h2>Vérification WhatsApp</h2>
<p>Entre le numéro à vérifier.</p>
<input id="phone" type="tel" placeholder="+225 0700000000">
<button onclick="checkNumber()">VÉRIFIER</button>
<button class="secondary" onclick="clearAll()">EFFACER</button>
<div id="result"></div>
<div class="info"><b style="color:white">Résultats possibles</b><br>
🔴 BAN : bannissement confirmé.<br>
🟢 NON BAN : absence de bannissement confirmée.<br>
🟡 STATUT INCONNU : aucune confirmation disponible.</div>
</div>
<footer>SILENCIEUX © 2026<br>Confidentialité • Sécurité • Fiabilité<br>Les résultats nécessitent une source officielle.</footer>
<script>
function checkNumber(){
  const phone=document.getElementById("phone").value.trim();
  const result=document.getElementById("result");
  const clean=phone.replace(/[\s\-]/g,"");
  if(!/^\+[1-9]\d{7,14}$/.test(clean)){
    result.className="unknown";
    result.textContent="NUMÉRO INVALIDE";
    return;
  }
  result.className="unknown";
  result.textContent="STATUT INCONNU : aucune confirmation officielle disponible.";
}
function clearAll(){
  document.getElementById("phone").value="";
  document.getElementById("result").textContent="";
}
</script>
</body>
</html>