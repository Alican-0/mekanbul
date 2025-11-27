use('mekanbul');

db.venues.insertMany([
  {

    "name": "Cadde Kahve Köşesi",
    "address": "Büyük Cadde No: 55/A, Nişantaşı, İstanbul",
    "rating": 4,
    "coordinates": [29.0090, 41.0450],
    "category": "Premium Zincir Kafe",
    "foodanddrink": ["Caramel Macchiato", "Mocha", "Club Sandviç", "Cheesecake"],
    "hours": [
      { "days": "Hafta İçi", "open": "07:30", "close": "00:00", "isClosed": false },
      { "days": "Hafta Sonu", "open": "08:00", "close": "01:00", "isClosed": false }
    ],
    "comments": [
      { "author": "Sinem Ö.", "rating": 4, "text": "Hızlı servisi ve merkezi konumuyla her zaman güvenilir bir tercih.", "date": new Date("2025-11-20T11:00:00Z") }
    ]
  },
  {

    "name": "Artizan Demleme",
    "address": "Küçük Bahçe Sokak No: 9, Cihangir, İstanbul",
    "rating": 5,
    "coordinates": [28.9805, 41.0310],
    "category": "Butik 3. Nesil Kahveci",
    "foodanddrink": ["Aeropress", "Single Origin filtre", "Çikolatalı sufle", "Cold Drip"],
    "hours": [
      { "days": "Salı-Paz", "open": "10:00", "close": "20:00", "isClosed": false },
      { "days": "Pzt", "open": "Kapalı", "close": "Kapalı", "isClosed": true }
    ],
    "comments": [
      { "author": "Deniz M.", "rating": 5, "text": "Her demleme özenle yapılıyor. Kahve tutkunları için harika.", "date": new Date("2025-11-23T16:30:00Z") }
    ]
  },
  {

    "name": "Yeşil Vadi Kahvaltı & Kafe",
    "address": "Mithatpaşa Caddesi No: 12, Bostanlı, İzmir",
    "rating": 4,
    "coordinates": [27.0500, 38.4500],
    "category": "Brunch ve Hafif Öğle Yemeği",
    "foodanddrink": ["Serpme Kahvaltı", "Pancake", "Avokadolu Tost", "Taze Meyve Suyu"],
    "hours": [
      { "days": "Her Gün", "open": "08:00", "close": "18:00", "isClosed": false }
    ],
    "comments": [
      { "author": "Kaan Y.", "rating": 4, "text": "Kahvaltıları çok çeşitli ve lezzetli. Hafta sonu sıra olabiliyor.", "date": new Date("2025-11-25T11:30:00Z") }
    ]
  },
  {

    "name": "Gökyüzü Teras Kafe",
    "address": "İş Merkezi Kule No: 10, Kat 25, Levent, İstanbul",
    "rating": 5,
    "coordinates": [29.0110, 41.0690],
    "category": "Manzaralı Şehir Kafesi",
    "foodanddrink": ["Kokteyller", "Pizza", "Salata Çeşitleri", "Premium Kahveler"],
    "hours": [
      { "days": "Pzt-Cuma", "open": "11:00", "close": "01:00", "isClosed": false },
      { "days": "Cmt-Paz", "open": "10:00", "close": "02:00", "isClosed": false }
    ],
    "comments": [
      { "author": "Filiz T.", "rating": 5, "text": "Mekan çok şık, İstanbul manzarası harika, fiyatlar biraz yüksek.", "date": new Date("2025-11-26T20:00:00Z") }
    ]
  },
  {

    "name": "Enerji Durağı",
    "address": "Üniversite Ana Kapısı Karşısı, Ankara",
    "rating": 3,
    "coordinates": [32.8590, 39.9335],
    "category": "Öğrenci / Canlı Kafe",
    "foodanddrink": ["Sınırsız Çay", "Tost", "Makarna", "Soğuk Kahveler"],
    "hours": [
      { "days": "Her Gün", "open": "07:00", "close": "23:00", "isClosed": false }
    ],
    "comments": [
      { "author": "Okan B.", "rating": 3, "text": "Gürültülü ama uygun fiyatlı ve priz bol.", "date": new Date("2025-11-27T14:00:00Z") }
    ]
  }
]);

