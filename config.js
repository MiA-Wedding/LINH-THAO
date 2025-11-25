/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Long Linh ",
  brideName: "Phương Thảo",

  weddingDate: "01/24/2026  17:30:00",
  location: "Trung tâm Tiệc cưới & Hội Nghị Mipec Palace - Tây Sơn",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/jg9FcJ85EcPiz1317",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d737.9396653023177!2d105.82413965217441!3d21.004944514328095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ac8147919f77%3A0x10224af144ebb98e!2zVHJ1bmcgdMOibSBUaeG7h2MgY8aw4bubaSAmIEjhu5lpIE5naOG7iyBNaXBlYyBQYWxhY2UgLSBUw6J5IFPGoW4!5e1!3m2!1svi!2s!4v1763926028238!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/3dCCTGr4JyE",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: " Long Linh",
      parents: " <br>Mẹ: Vũ Minh Hiền",
      address: "Địa chỉ: P1-D7 TT Ngoại Thương,Phường Văn Miếu-Quốc Tử Giám, Hà Nội "
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Phương Thảo",
      parents: "Bố: Nguyễn Xuân Hùng<br>Mẹ: Nguyễn Thị Xuân",
      address: "Địa chỉ: số 7, ngách 103 ngõ Xã Đàn 2, Phường Đống Đa, Hà Nội"
    }
  },
    qr: [
    {src: "assets/QR01.jpg", title: "NGUYEN PHUONG THAO", info: "Chân thành cảm ơn"}
  ],
};
