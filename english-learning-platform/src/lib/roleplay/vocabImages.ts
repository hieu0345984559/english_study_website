/**
 * Hình minh họa mặc định cho từ vựng (emoji – hiện ngay, không cần tải ảnh).
 * Admin có thể thay bằng ảnh thật hoặc emoji khác cho từng từ trong trang soạn nội dung (ô "Hình").
 */
const EMOJI: Record<string, string> = {
  // Phòng Y tế
  headache: "🤕", fever: "🤒", stomachache: "🤢", dizzy: "😵‍💫", "scrape / scratch": "🩹", bandage: "🩹",
  temperature: "🌡️", "first aid": "⛑️", rest: "🛌",
  // Cổng trường
  "security guard": "💂", visitor: "🧑‍💼", "visitor pass": "🪪", "parking area": "🅿️", "lost and found": "🔎",
  "homeroom teacher": "👩‍🏫", "go straight": "⬆️", "next to": "↔️", opposite: "🔄",
  // Sân thể thao
  borrow: "🤲", return: "↩️", racket: "🏸", shuttlecock: "🏸", tournament: "🏆", "sign up": "📝", referee: "🧑‍⚖️",
  score: "🔢", foul: "🟨", whistle: "📯",
  // Phòng truyền thống
  "found (founded)": "🏛️", achievement: "🥇", trophy: "🏆", certificate: "📜", exhibit: "🖼️", model: "🧩",
  "former students": "🎓", prize: "🎁", sensor: "📡",
  // Phòng Đoàn
  "youth union": "🚩", volunteer: "🙋", charity: "💝", event: "🎉", form: "📋", campaign: "📣", donate: "🎁", member: "🧑‍🤝‍🧑",
  // Tư vấn tâm lý
  stressed: "😣", worried: "😟", pressure: "🏋️", advice: "💬", focus: "🎯", "manage time": "⏰", confident: "😎",
  break: "☕", support: "🤝",
  // Căng tin
  canteen: "🍽️", menu: "📋", "sticky rice": "🍙", "noodle soup": "🍜", vegetarian: "🥦", spicy: "🌶️",
  "queue / line": "🧍‍♂️", change: "💵", tray: "🍱",
  // Thư viện
  librarian: "👩‍💼", renew: "🔁", "due date": "📅", "student card": "🪪", "shelf / aisle": "📚", novel: "📖", "keep quiet": "🤫",
  // Nhà sách
  stationery: "✏️", ruler: "📏", notebook: "📓", folder: "📁", highlighter: "🖍️", eraser: "🧽", aisle: "🛤️",
  receipt: "🧾", discount: "🏷️",
  // Trà sữa
  order: "🛎️", topping: "🍮", "tapioca pearls": "🧋", "sugar level": "🍬", "less ice": "🧊", "to go / takeaway": "🥡",
  "for here / dine-in": "🪑", promotion: "🎊", croissant: "🥐",
  // Tiệm thuốc
  pharmacist: "🧑‍⚕️", cough: "😷", "cough syrup": "🧴", plaster: "🩹", tablet: "💊", dosage: "🥄", "side effect": "⚠️",
  allergic: "🤧", "expiry date": "📆",
  // Sửa xe
  "flat tyre": "🛞", "inner tube": "⭕", puncture: "📌", brake: "🛑", chain: "⛓️", pump: "🎈", battery: "🔋",
  charge: "🔌", replace: "🔧",
  // Xe buýt
  "bus route": "🗺️", "bus stop": "🚏", ticket: "🎫", "monthly pass": "🎟️", fare: "💰", "get on / get off": "🚌",
  "next stop": "⏭️", "priority seat": "♿", transfer: "🔀",
  // Quần áo
  size: "📐", "fitting room": "🚪", "try on": "👕", tight: "🤏", loose: "👖", hoodie: "🧥", jeans: "👖",
  exchange: "🔄", "on sale": "🏷️",
  // Trái cây
  ripe: "🥭", fresh: "🍏", sweet: "🍯", sour: "🍋", "a kilo": "⚖️", "half a kilo": "⚖️", bunch: "🍌", watermelon: "🍉",
  // Làm tóc
  haircut: "💇", trim: "✂️", "fringe / bangs": "💇‍♀️", sides: "↔️", layers: "🪜", wash: "🚿", "blow-dry": "💨",
  mirror: "🪞", appointment: "🗓️",
  // Bưu điện
  parcel: "📦", letter: "✉️", envelope: "✉️", stamp: "📮", scale: "⚖️", express: "⚡", "tracking number": "🔢",
  "pick up": "📥", "sender / receiver": "📤",
  // Quầy thông tin
  "information desk": "ℹ️", map: "🗺️", restroom: "🚻", playground: "🛝", "entrance / exit": "🚪",
  "opening hours": "🕘", "ticket counter": "🎟️", fountain: "⛲", "on foot": "🚶",
};

/** Hình của một từ: ảnh/emoji admin đặt > emoji mặc định theo từ > null (hiện chữ cái đầu). */
export function vocabImage(term: string, image?: string | null): { kind: "url" | "emoji"; value: string } | null {
  const v = (image ?? "").trim();
  if (v) return /^(https?:\/\/|\/(?!\/))/.test(v) ? { kind: "url", value: v } : { kind: "emoji", value: v };
  const e = EMOJI[term.trim().toLowerCase()];
  return e ? { kind: "emoji", value: e } : null;
}
