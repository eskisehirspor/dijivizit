"""Writes pro/posts.json: per-post layout, render and copy for posts 30-76.
Copy (eyebrow, title, body, ghost word) comes from ads/posts.json."""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
A = {a["id"]: a for a in json.load(open(os.path.join(H, "..", "ads", "posts.json")))}
S = json.load(open(os.path.join(H, "..", "schedule.json")))
MET = ["nfc", "NFC + QR"], ["shield", "Metal gövde"], ["truck", "72 saatte kargo"]
WOOD = ["nfc", "NFC + QR"], ["check", "Gerçek ahşap"], ["truck", "Ücretsiz kargo"]
PVC = ["nfc", "NFC + QR"], ["check", "Hafif ve ince"], ["truck", "Ücretsiz kargo"]
APP = ["app", "Uygulama yok"], ["nfc", "iPhone · Android"], ["qr", "QR yedeği"]
T = {"silver": "Gümüş metal", "gold": "Gold metal", "black": "Siyah metal", "wood": "Koyu ahşap", "wood-light": "Açık ahşap", "pvc-black": "Mat PVC"}
P = {
 "30-a18": dict(layout="detail", image="noir-macro-wood-light", finish="wood-light", chips=WOOD),
 "31-a12": dict(layout="detail", image="noir-back-silver", finish="silver", chips=[["card", "Çerçeveli arka"], ["shield", "Metal"], ["check", "2.799 TL"]]),
 "32-a10": dict(layout="detail", image="noir-back-black", finish="black", chips=[["nfc", "NFC dairesi"], ["qr", "QR yedeği"], ["check", "Baskısız arka"]]),
 "33-a07": dict(layout="hero", image="cut-lean-wood", finish="wood", price="1.399", chips=WOOD),
 "34-a50": dict(layout="statement", image="cut-fan", finish="gold", w=560, cy=860),
 "35-a20": dict(layout="hero", image="cut-float-gold", finish="gold", tag="Kurumsal", chips=[["card", "Logonuz kazınır"], ["check", "10+ kart"], ["edit", "Tek panel"]]),
 "36-a53": dict(layout="side", image="cut-tap-wood", finish="wood", feats=[["nfc", "Telefona dokundur"], ["check", "Rehbere kaydedilir"], ["app", "Uygulama gerekmez"]]),
 "37-a38": dict(layout="hero", image="cut-lean-pvc-black", finish="pvc-black", price="1.600", chips=PVC),
 "38-a22": dict(layout="hero", w=700, image="cut-duo-wood", finish="wood", tag="Kurumsal", chips=[["card", "Firma logolu"], ["edit", "Tek panel"], ["check", "10+ kart"]]),
 "39-a04": dict(layout="hero", image="cut-float-black", finish="black", price="2.799", chips=MET),
 "40-a31": dict(layout="number", num="72", unit="ÜCRETSİZ KARGO", finish="wood", chips=[["truck", "Ücretsiz kargo"], ["shield", "Ücretsiz değişim"], ["check", "KDV dahil"]]),
 "41-a35": dict(layout="photo", image="public/landing/products/black/el-1.webp", finish="black", price="2.799", chips=MET),
 "42-a40": dict(layout="statement", image="cut-float-silver", finish="silver", w=600, cy=880, ghost="KÂĞIT"),
 "43-a17": dict(layout="detail", image="noir-macro-black", finish="black", chips=[["check", "Kumlu mat yüzey"], ["card", "Lazer kazıma"], ["shield", "2.799 TL"]]),
 "44-a51": dict(layout="hero", image="cut-lean-black", finish="black", tag="Fuar", chips=[["nfc", "Sınırsız paylaşım"], ["qr", "QR yedeği"], ["truck", "72 saatte kargo"]]),
 "45-a43": dict(layout="screen", image="profil", finish="gold", feats=[["nfc", "Kartı telefona yaklaştır"], ["globe", "Profilin tarayıcıda açılır"], ["check", "Tek dokunuşla rehbere kaydet"]]),
 "46-a23": dict(layout="hero", image="cut-lean-gold", finish="gold", price="2.799", chips=MET),
 "47-a01": dict(layout="statement", image="cut-float-black", finish="black", w=620, cy=880),
 "48-a34": dict(layout="detail", image="noir-edge-gold", finish="gold", chips=[["check", "Kenardan kenara gold"], ["card", "Lazer kazıma"], ["shield", "2.799 TL"]]),
 "49-a08": dict(layout="hero", image="cut-lean-wood-light", finish="wood-light", price="1.399", chips=WOOD),
 "50-a42": dict(layout="screen", image="belgeler", finish="silver", feats=[["card", "Fatura ve şirket bilgileri"], ["edit", "Belgeler ve kataloglar"], ["check", "Uzmanlık alanların"]]),
 "51-a45": dict(layout="screen", image="panel", finish="black", feats=[["edit", "Panelden düzenle"], ["phone", "Yeni numaran anında yayında"], ["card", "Kartın aynı kalır"]]),
 "52-a57": dict(layout="side", image="cut-tap-black", finish="black", feats=[["globe", "Randevu linki ve konum"], ["phone", "WhatsApp ve telefon"], ["check", "Tek dokunuşla rehberde"]]),
 "53-a41": dict(layout="index", image="cut-fan", finish="gold"),
 "54-a27": dict(layout="hero", rot=5, image="cut-float-wood", finish="wood", price="1.399", chips=[["nfc", "Pili yok"], ["check", "Şarjı yok"], ["shield", "Yıllarca çalışır"]]),
 "55-a29": dict(layout="statement", image="cut-float-gold", finish="gold", w=600, cy=880),
 "56-a46": dict(layout="screen", image="banka", finish="gold", feats=[["card", "Hesap sahibi ve IBAN"], ["check", "Tek dokunuşla kopyala"], ["edit", "Fatura bilgileri hazır"]]),
 "57-a36": dict(layout="hero", rot=-6, image="cut-float-silver", finish="silver", price="2.799", chips=MET),
 "58-a48": dict(layout="number", num="0", unit="IPHONE · ANDROID", finish="pvc-black", chips=APP),
 "59-a37": dict(layout="detail", image="noir-macro-gold", finish="gold", chips=[["check", "Ayna parlaklığı"], ["card", "Lazer kazıma"], ["shield", "2.799 TL"]]),
 "60-a52": dict(layout="side", image="cut-tap-gold", finish="gold", feats=[["nfc", "Telefona dokundur"], ["globe", "Profilin açılsın"], ["check", "Rehbere kaydolsun"]]),
 "61-a32": dict(layout="number", num="14", unit="SHOPIER GÜVENCESİ", finish="silver", chips=[["shield", "Shopier güvencesi"], ["check", "Ücretsiz değişim"], ["truck", "Ücretsiz kargo"]]),
 "62-a30": dict(layout="hero", image="cut-lean-silver", finish="silver", tag="Takip", chips=[["edit", "Kişiye not ekle"], ["check", "Takip tarihi"], ["globe", "E-posta hatırlatma"]]),
 "63-a02": dict(layout="hero", image="cut-stack", finish="gold", chips=APP),
 "64-a26": dict(layout="side", image="cut-tap-black", finish="silver", feats=[["nfc", "Tek dokunuş"], ["phone", "Telefon ve WhatsApp"], ["check", "Rehbere kayıt"]]),
 "65-a14": dict(layout="detail", image="noir-back-gold", finish="gold", chips=[["check", "Ayna parlaklığı"], ["card", "Gold çerçeveli arka"], ["shield", "2.799 TL"]]),
 "66-a33": dict(layout="hero", eyebrow="Ahşap · tek yüz baskı", image="cut-float-wood-light", finish="wood-light", price="1.399", chips=[["card", "Önde logo"], ["nfc", "Sağda NFC"], ["check", "Arka sade"]]),
 "67-a16": dict(layout="detail", image="noir-macro-pvc-black", finish="pvc-black", chips=PVC),
 "68-a55": dict(layout="hero", w=700, image="cut-duo-black-gold", finish="gold", chips=MET),
 "69-a47": dict(layout="statement", image="cut-stack", finish="silver", w=620, cy=890),
 "70-a06": dict(layout="detail", image="noir-edge-silver", finish="silver", chips=[["check", "Parlak gümüş"], ["card", "Çerçeveli mat arka"], ["shield", "2.799 TL"]]),
 "71-a03": dict(layout="index", image="cut-stack", finish="gold"),
 "72-a13": dict(layout="detail", image="noir-macro-wood", finish="wood", chips=WOOD),
 "73-a09": dict(layout="hero", image="cut-lean-pvc-black", finish="pvc-black", price="1.600", chips=PVC),
 "74-a25": dict(layout="side", image="cut-tap-black", finish="black", feats=[["nfc", "iPhone"], ["nfc", "NFC'li Android"], ["app", "Uygulama gerekmez"]]),
 "75-a24": dict(layout="statement", image="cut-float-silver", finish="silver", w=600, cy=880),
 "76-a15": dict(layout="detail", image="noir-macro-silver", finish="silver", chips=[["check", "Parlak gümüş"], ["card", "Koyu lazer kazıma"], ["shield", "Silinmez"]]),
}
out = []
for i, x in enumerate(S["posts"]):
    if x["id"] not in P:
        continue
    a = A[x["source"].split("/")[1]]
    d = dict(id=x["id"], n=i + 1, eyebrow=a["eyebrow"], title=a["title"], body=a["body"], ghost=a.get("ghost") or "")
    d.update(P[x["id"]])
    if d.get("tag") is None and d.get("finish"):
        d["tag"] = T[d["finish"]]
    out.append(d)
json.dump(out, open(os.path.join(H, "posts.json"), "w"), ensure_ascii=False, indent=1)
print(len(out))
