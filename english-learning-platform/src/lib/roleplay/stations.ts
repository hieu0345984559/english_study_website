// Nội dung nhập vai chuyển từ ISC (In-School Contexts), xuất từ backend/data/isc.db ngày 2026-12-02.
// Chỉ gồm các gian đang hiển thị. Muốn sửa nội dung thì sửa trực tiếp file này.
// Mẫu câu: phần {a|b|c} là ô thay thế.

export type RolePosition = 0 | 1;
export type RolePlayZone = { id: number; code: string; nameVi: string; nameEn: string };
export type RolePlayRole = { position: RolePosition; nameEn: string; nameVi: string };
export type RolePlayPhrase = { role: RolePosition; text: string };
export type RolePlayVocab = { term: string; meaningVi: string; image?: string };
export type RolePlayLine = { lineNo: number; role: RolePosition; textEn: string; textVi: string };
export type RolePlayStation = {
  slug: string;
  zoneId: number;
  nameEn: string;
  nameVi: string;
  situation: string;
  value: string | null;
  roles: RolePlayRole[];
  phrases: RolePlayPhrase[];
  vocab: RolePlayVocab[];
  dialogue: RolePlayLine[];
};

export const ROLEPLAY_ZONES: RolePlayZone[] = [
  {
    "id": 0,
    "code": "IN_SCHOOL",
    "nameVi": "Không gian học đường",
    "nameEn": "In-School Contexts"
  },
  {
    "id": 1,
    "code": "DAILY_LIFE",
    "nameVi": "Dịch vụ và đời sống thường nhật",
    "nameEn": "Daily Life Services"
  },
  {
    "id": 2,
    "code": "PUBLIC",
    "nameVi": "Giao tiếp công cộng",
    "nameEn": "Public Spaces"
  }
];

export const ROLEPLAY_STATIONS: RolePlayStation[] = [
  {
    "slug": "infirmary",
    "zoneId": 0,
    "nameEn": "School Infirmary",
    "nameVi": "Phòng Y tế nhà trường",
    "situation": "Học sinh đóng vai bệnh nhân mô tả triệu chứng (đau đầu, sốt, đau bụng, trầy xước); nhân viên y tế hướng dẫn nghỉ ngơi, uống nước hoặc sơ cứu.",
    "value": "Học cách diễn đạt cảm xúc và tình trạng cơ thể bằng tiếng Anh.",
    "roles": [
      {
        "position": 0,
        "nameEn": "School nurse",
        "nameVi": "Nhân viên y tế"
      },
      {
        "position": 1,
        "nameEn": "Student",
        "nameVi": "Học sinh (bệnh nhân)"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "What's the matter?"
      },
      {
        "role": 0,
        "text": "When did it start?"
      },
      {
        "role": 0,
        "text": "Let me {take your temperature|clean the cut|check your knee}."
      },
      {
        "role": 0,
        "text": "You should {lie down for a while|drink some warm water|go home and rest}."
      },
      {
        "role": 0,
        "text": "Don't worry. You'll feel better soon."
      },
      {
        "role": 1,
        "text": "I don't feel well."
      },
      {
        "role": 1,
        "text": "I have a {headache|fever|stomachache|sore throat}."
      },
      {
        "role": 1,
        "text": "I {fell down|scraped my knee|cut my finger} during {PE class|break time}."
      },
      {
        "role": 1,
        "text": "It started {this morning|after PE class|an hour ago}."
      },
      {
        "role": 1,
        "text": "Can you call my {parents|homeroom teacher}?"
      }
    ],
    "vocab": [
      {
        "term": "headache",
        "meaningVi": "đau đầu"
      },
      {
        "term": "fever",
        "meaningVi": "sốt"
      },
      {
        "term": "stomachache",
        "meaningVi": "đau bụng"
      },
      {
        "term": "dizzy",
        "meaningVi": "chóng mặt"
      },
      {
        "term": "scrape / scratch",
        "meaningVi": "vết trầy xước"
      },
      {
        "term": "bandage",
        "meaningVi": "băng gạc"
      },
      {
        "term": "temperature",
        "meaningVi": "nhiệt độ"
      },
      {
        "term": "first aid",
        "meaningVi": "sơ cứu"
      },
      {
        "term": "rest",
        "meaningVi": "nghỉ ngơi"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 1,
        "textEn": "Excuse me. I don't feel well.",
        "textVi": "Em xin phép ạ. Em thấy không khỏe."
      },
      {
        "lineNo": 2,
        "role": 0,
        "textEn": "Come in and sit down. What's the matter?",
        "textVi": "Vào đây ngồi đi em. Em bị sao vậy?"
      },
      {
        "lineNo": 3,
        "role": 1,
        "textEn": "I have a headache and I feel a bit dizzy.",
        "textVi": "Em bị đau đầu và hơi chóng mặt."
      },
      {
        "lineNo": 4,
        "role": 0,
        "textEn": "When did it start?",
        "textVi": "Bắt đầu từ lúc nào?"
      },
      {
        "lineNo": 5,
        "role": 1,
        "textEn": "It started after PE class.",
        "textVi": "Từ sau giờ thể dục ạ."
      },
      {
        "lineNo": 6,
        "role": 0,
        "textEn": "Let me take your temperature. It's 37.5 degrees. You have a slight fever.",
        "textVi": "Để cô đo nhiệt độ. 37,5 độ. Em sốt nhẹ."
      },
      {
        "lineNo": 7,
        "role": 1,
        "textEn": "What should I do?",
        "textVi": "Em nên làm gì ạ?"
      },
      {
        "lineNo": 8,
        "role": 0,
        "textEn": "You should lie down for a while and drink some warm water. I'll tell your homeroom teacher.",
        "textVi": "Em nằm nghỉ một lúc và uống nước ấm. Cô sẽ báo giáo viên chủ nhiệm."
      },
      {
        "lineNo": 9,
        "role": 1,
        "textEn": "Thank you very much.",
        "textVi": "Em cảm ơn cô nhiều ạ."
      }
    ]
  },
  {
    "slug": "gate",
    "zoneId": 0,
    "nameEn": "School Gate & Guard Post",
    "nameVi": "Cổng trường và bàn bảo vệ",
    "situation": "Chỉ đường cho khách hoặc phụ huynh mới đến trường, đăng ký gửi xe, báo mất đồ, nhờ liên lạc với giáo viên chủ nhiệm.",
    "value": "Rèn kỹ năng chỉ đường, giao tiếp lịch sự và phản xạ nhanh với tình huống ở cổng trường.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Security guard",
        "nameVi": "Bảo vệ"
      },
      {
        "position": 1,
        "nameEn": "Visitor / Parent",
        "nameVi": "Khách hoặc phụ huynh"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "Good morning. How can I help you?"
      },
      {
        "role": 0,
        "text": "May I see your {ID card|appointment letter}, please?"
      },
      {
        "role": 0,
        "text": "Go straight, then turn {left|right} at the {library|canteen}."
      },
      {
        "role": 0,
        "text": "Please write your name in the visitor book."
      },
      {
        "role": 0,
        "text": "Please park your {bike|motorbike} in the parking area on the {left|right}."
      },
      {
        "role": 1,
        "text": "Excuse me, where is the {principal's office|teachers' room|Class 10A1}?"
      },
      {
        "role": 1,
        "text": "I'm here to see {my son's teacher|Ms. Hoa}."
      },
      {
        "role": 1,
        "text": "Could you call {the homeroom teacher|Mr. Nam} for me?"
      },
      {
        "role": 1,
        "text": "I think I {lost my wallet|left my bag} near the gate."
      },
      {
        "role": 1,
        "text": "Where can I park my {bike|motorbike}?"
      }
    ],
    "vocab": [
      {
        "term": "security guard",
        "meaningVi": "bảo vệ"
      },
      {
        "term": "visitor",
        "meaningVi": "khách"
      },
      {
        "term": "visitor pass",
        "meaningVi": "thẻ khách"
      },
      {
        "term": "parking area",
        "meaningVi": "bãi gửi xe"
      },
      {
        "term": "lost and found",
        "meaningVi": "nơi giữ đồ thất lạc"
      },
      {
        "term": "homeroom teacher",
        "meaningVi": "giáo viên chủ nhiệm"
      },
      {
        "term": "go straight",
        "meaningVi": "đi thẳng"
      },
      {
        "term": "next to",
        "meaningVi": "bên cạnh"
      },
      {
        "term": "opposite",
        "meaningVi": "đối diện"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 0,
        "textEn": "Good morning. Can I help you?",
        "textVi": "Chào anh. Tôi giúp gì được ạ?"
      },
      {
        "lineNo": 2,
        "role": 1,
        "textEn": "Good morning. I'm Minh's father. I'm here to meet his homeroom teacher, Ms. Hoa.",
        "textVi": "Chào anh. Tôi là bố của Minh. Tôi đến gặp cô Hoa, giáo viên chủ nhiệm của cháu."
      },
      {
        "lineNo": 3,
        "role": 0,
        "textEn": "May I see your ID card, please?",
        "textVi": "Cho tôi xem căn cước của anh được không?"
      },
      {
        "lineNo": 4,
        "role": 1,
        "textEn": "Sure. Here you are.",
        "textVi": "Được chứ. Của anh đây."
      },
      {
        "lineNo": 5,
        "role": 0,
        "textEn": "Thank you. Please write your name in the visitor book. Here's your visitor pass.",
        "textVi": "Cảm ơn anh. Anh ghi tên vào sổ khách nhé. Đây là thẻ khách."
      },
      {
        "lineNo": 6,
        "role": 1,
        "textEn": "Where is the teachers' room?",
        "textVi": "Phòng giáo viên ở đâu vậy?"
      },
      {
        "lineNo": 7,
        "role": 0,
        "textEn": "Go straight, then turn left at the library. It's on the second floor, next to the meeting room.",
        "textVi": "Anh đi thẳng, đến thư viện thì rẽ trái. Phòng ở tầng hai, cạnh phòng họp."
      },
      {
        "lineNo": 8,
        "role": 1,
        "textEn": "And where can I park my motorbike?",
        "textVi": "Còn tôi gửi xe máy ở đâu?"
      },
      {
        "lineNo": 9,
        "role": 0,
        "textEn": "In the parking area on your right. I'll call Ms. Hoa and tell her you're here.",
        "textVi": "Ở bãi xe bên phải. Tôi sẽ gọi báo cô Hoa là anh đã đến."
      },
      {
        "lineNo": 10,
        "role": 1,
        "textEn": "Thank you very much.",
        "textVi": "Cảm ơn anh nhiều."
      }
    ]
  },
  {
    "slug": "sports",
    "zoneId": 0,
    "nameEn": "Sports Field & Gym",
    "nameVi": "Sân thể thao và nhà đa năng",
    "situation": "Mượn và trả dụng cụ thể thao (bóng đá, vợt cầu lông), đăng ký giải đấu, thảo luận luật chơi hoặc làm trọng tài.",
    "value": "Đưa từ vựng thể thao và tinh thần đồng đội vào giao tiếp tự nhiên.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Equipment keeper",
        "nameVi": "Người quản lý dụng cụ"
      },
      {
        "position": 1,
        "nameEn": "Student player",
        "nameVi": "Học sinh"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "What would you like to borrow?"
      },
      {
        "role": 0,
        "text": "Please write your {name and class|student number} on the list."
      },
      {
        "role": 0,
        "text": "Bring {it|them} back {before 5 p.m.|after the match}."
      },
      {
        "role": 0,
        "text": "The {badminton|football} tournament starts {next Friday|on Monday}."
      },
      {
        "role": 0,
        "text": "{Foul|Out|Goal}! It's {a free kick|a point} for {Team A|Team B}."
      },
      {
        "role": 1,
        "text": "Can I borrow {a football|two badminton rackets|some shuttlecocks}?"
      },
      {
        "role": 1,
        "text": "How long can I keep {it|them}?"
      },
      {
        "role": 1,
        "text": "I'd like to sign up for the {badminton|football} tournament."
      },
      {
        "role": 1,
        "text": "What are the rules?"
      },
      {
        "role": 1,
        "text": "Sorry, the {net|ball} is {torn|flat}."
      }
    ],
    "vocab": [
      {
        "term": "borrow",
        "meaningVi": "mượn"
      },
      {
        "term": "return",
        "meaningVi": "trả"
      },
      {
        "term": "racket",
        "meaningVi": "vợt"
      },
      {
        "term": "shuttlecock",
        "meaningVi": "quả cầu lông"
      },
      {
        "term": "tournament",
        "meaningVi": "giải đấu"
      },
      {
        "term": "sign up",
        "meaningVi": "đăng ký"
      },
      {
        "term": "referee",
        "meaningVi": "trọng tài"
      },
      {
        "term": "score",
        "meaningVi": "tỉ số"
      },
      {
        "term": "foul",
        "meaningVi": "phạm lỗi"
      },
      {
        "term": "whistle",
        "meaningVi": "còi"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 1,
        "textEn": "Hi! Can I borrow two badminton rackets and some shuttlecocks?",
        "textVi": "Chào thầy! Em mượn hai cây vợt cầu lông và vài quả cầu được không ạ?"
      },
      {
        "lineNo": 2,
        "role": 0,
        "textEn": "Sure. Please write your name and class on the list.",
        "textVi": "Được. Em ghi tên và lớp vào danh sách nhé."
      },
      {
        "lineNo": 3,
        "role": 1,
        "textEn": "Done. How long can I keep them?",
        "textVi": "Xong rồi ạ. Em được giữ đến bao giờ ạ?"
      },
      {
        "lineNo": 4,
        "role": 0,
        "textEn": "Bring them back before 5 p.m.",
        "textVi": "Trả trước 5 giờ chiều nhé."
      },
      {
        "lineNo": 5,
        "role": 1,
        "textEn": "OK. By the way, I'd like to sign up for the badminton tournament.",
        "textVi": "Vâng. Nhân tiện, em muốn đăng ký giải cầu lông ạ."
      },
      {
        "lineNo": 6,
        "role": 0,
        "textEn": "Great! It starts next Friday. Singles or doubles?",
        "textVi": "Tốt quá! Giải bắt đầu thứ Sáu tới. Đánh đơn hay đánh đôi?"
      },
      {
        "lineNo": 7,
        "role": 1,
        "textEn": "Doubles, with my classmate Lan. What are the rules?",
        "textVi": "Đánh đôi với bạn Lan cùng lớp ạ. Luật chơi thế nào ạ?"
      },
      {
        "lineNo": 8,
        "role": 0,
        "textEn": "Each game is 21 points. The first team to win two games wins the match.",
        "textVi": "Mỗi ván 21 điểm. Đội nào thắng hai ván trước thì thắng trận."
      },
      {
        "lineNo": 9,
        "role": 1,
        "textEn": "Got it. Thanks!",
        "textVi": "Em hiểu rồi. Cảm ơn thầy!"
      }
    ]
  },
  {
    "slug": "tradition",
    "zoneId": 0,
    "nameEn": "Tradition & Exhibition Room",
    "nameVi": "Phòng truyền thống và triển lãm",
    "situation": "Học sinh làm hướng dẫn viên, giới thiệu lịch sử nhà trường, thành tích nổi bật, thuyết minh sản phẩm STEM hoặc mỹ thuật do học sinh làm.",
    "value": "Luyện thuyết minh, giới thiệu và trả lời câu hỏi của khách tham quan.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Student guide",
        "nameVi": "Hướng dẫn viên học sinh"
      },
      {
        "position": 1,
        "nameEn": "Visitor",
        "nameVi": "Khách tham quan"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "Welcome to our school's {tradition room|exhibition}."
      },
      {
        "role": 0,
        "text": "Our school was founded in {1998|year}."
      },
      {
        "role": 0,
        "text": "This is {a trophy|a photo|a robot} from {the national contest|our STEM club}."
      },
      {
        "role": 0,
        "text": "It was made by students in {grade 11|our art club}."
      },
      {
        "role": 0,
        "text": "Do you have any questions?"
      },
      {
        "role": 1,
        "text": "When was the school founded?"
      },
      {
        "role": 1,
        "text": "What is this {trophy|robot|painting} for?"
      },
      {
        "role": 1,
        "text": "Who made {it|this model}?"
      },
      {
        "role": 1,
        "text": "How does it work?"
      },
      {
        "role": 1,
        "text": "That's {amazing|impressive}! Can I take a photo?"
      }
    ],
    "vocab": [
      {
        "term": "found (founded)",
        "meaningVi": "thành lập"
      },
      {
        "term": "achievement",
        "meaningVi": "thành tích"
      },
      {
        "term": "trophy",
        "meaningVi": "cúp"
      },
      {
        "term": "certificate",
        "meaningVi": "giấy chứng nhận"
      },
      {
        "term": "exhibit",
        "meaningVi": "hiện vật trưng bày"
      },
      {
        "term": "model",
        "meaningVi": "mô hình"
      },
      {
        "term": "former students",
        "meaningVi": "cựu học sinh"
      },
      {
        "term": "prize",
        "meaningVi": "giải thưởng"
      },
      {
        "term": "sensor",
        "meaningVi": "cảm biến"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 0,
        "textEn": "Hello and welcome to our school's tradition room. I'm Nam, your guide today.",
        "textVi": "Xin chào và chào mừng đến phòng truyền thống của trường. Em là Nam, hướng dẫn viên hôm nay."
      },
      {
        "lineNo": 2,
        "role": 1,
        "textEn": "Nice to meet you, Nam. When was the school founded?",
        "textVi": "Rất vui được gặp em. Trường thành lập năm nào?"
      },
      {
        "lineNo": 3,
        "role": 0,
        "textEn": "It was founded in 1998. These photos show our first students and teachers.",
        "textVi": "Trường thành lập năm 1998. Những bức ảnh này là lứa học sinh và thầy cô đầu tiên."
      },
      {
        "lineNo": 4,
        "role": 1,
        "textEn": "What is this trophy for?",
        "textVi": "Chiếc cúp này là của giải gì?"
      },
      {
        "lineNo": 5,
        "role": 0,
        "textEn": "It's from the national robotics competition last year. Our team won second prize.",
        "textVi": "Đây là cúp cuộc thi robot toàn quốc năm ngoái. Đội trường em đạt giải Nhì."
      },
      {
        "lineNo": 6,
        "role": 1,
        "textEn": "Impressive! And this model?",
        "textVi": "Ấn tượng quá! Còn mô hình này?"
      },
      {
        "lineNo": 7,
        "role": 0,
        "textEn": "It's a smart watering system made by our STEM club. A sensor checks the soil and turns on the water.",
        "textVi": "Đây là hệ thống tưới thông minh do câu lạc bộ STEM làm. Cảm biến kiểm tra đất rồi bật nước."
      },
      {
        "lineNo": 8,
        "role": 1,
        "textEn": "That's amazing! Can I take a photo?",
        "textVi": "Tuyệt quá! Tôi chụp ảnh được không?"
      },
      {
        "lineNo": 9,
        "role": 0,
        "textEn": "Of course. Do you have any other questions?",
        "textVi": "Tất nhiên rồi ạ. Còn câu hỏi nào khác không ạ?"
      }
    ]
  },
  {
    "slug": "union",
    "zoneId": 0,
    "nameEn": "Youth Union Office",
    "nameVi": "Phòng Đoàn Thanh niên",
    "situation": "Đăng ký tham gia hoạt động tình nguyện, hỏi lịch và nhiệm vụ, đề xuất ý tưởng cho phong trào của trường.",
    "value": "Luyện cách đăng ký, hỏi thông tin và trình bày ý tưởng một cách chủ động.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Union secretary",
        "nameVi": "Bí thư Đoàn"
      },
      {
        "position": 1,
        "nameEn": "Student member",
        "nameVi": "Đoàn viên"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "We're organizing a {charity fair|tree-planting day|book drive} on {Sunday|the 26th}."
      },
      {
        "role": 0,
        "text": "Would you like to join?"
      },
      {
        "role": 0,
        "text": "Please fill in this form."
      },
      {
        "role": 0,
        "text": "Can you help with {decorating|taking photos|selling food}?"
      },
      {
        "role": 0,
        "text": "Thank you for volunteering!"
      },
      {
        "role": 1,
        "text": "I'd like to {join|volunteer for} the {charity fair|tree-planting day}."
      },
      {
        "role": 1,
        "text": "What time does it start?"
      },
      {
        "role": 1,
        "text": "What should I bring?"
      },
      {
        "role": 1,
        "text": "I'm good at {drawing|taking photos|singing}."
      },
      {
        "role": 1,
        "text": "I have an idea: we could {collect old books|plant trees around the school}."
      }
    ],
    "vocab": [
      {
        "term": "Youth Union",
        "meaningVi": "Đoàn Thanh niên"
      },
      {
        "term": "volunteer",
        "meaningVi": "tình nguyện"
      },
      {
        "term": "charity",
        "meaningVi": "từ thiện"
      },
      {
        "term": "event",
        "meaningVi": "sự kiện"
      },
      {
        "term": "sign up",
        "meaningVi": "đăng ký"
      },
      {
        "term": "form",
        "meaningVi": "phiếu"
      },
      {
        "term": "campaign",
        "meaningVi": "chiến dịch"
      },
      {
        "term": "donate",
        "meaningVi": "quyên góp"
      },
      {
        "term": "member",
        "meaningVi": "đoàn viên"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 1,
        "textEn": "Hi. I saw the poster about the charity fair. I'd like to volunteer.",
        "textVi": "Chào chị. Em thấy áp phích hội chợ từ thiện. Em muốn tham gia tình nguyện."
      },
      {
        "lineNo": 2,
        "role": 0,
        "textEn": "Great! The fair is on Sunday morning, from 7 to 11.",
        "textVi": "Tốt quá! Hội chợ diễn ra sáng Chủ nhật, từ 7 đến 11 giờ."
      },
      {
        "lineNo": 3,
        "role": 1,
        "textEn": "What can I help with?",
        "textVi": "Em có thể giúp việc gì ạ?"
      },
      {
        "lineNo": 4,
        "role": 0,
        "textEn": "We need people for decorating, taking photos and selling food. What are you good at?",
        "textVi": "Bọn chị cần người trang trí, chụp ảnh và bán đồ ăn. Em giỏi việc gì?"
      },
      {
        "lineNo": 5,
        "role": 1,
        "textEn": "I'm good at drawing. I can make posters.",
        "textVi": "Em vẽ khá. Em có thể làm áp phích."
      },
      {
        "lineNo": 6,
        "role": 0,
        "textEn": "Perfect. Please fill in this form with your name and class.",
        "textVi": "Tuyệt. Em điền tên và lớp vào phiếu này nhé."
      },
      {
        "lineNo": 7,
        "role": 1,
        "textEn": "Here you are. Should I bring anything?",
        "textVi": "Đây ạ. Em có cần mang gì không ạ?"
      },
      {
        "lineNo": 8,
        "role": 0,
        "textEn": "Bring a hat and a water bottle. We'll meet at the school gate at 6:30.",
        "textVi": "Mang mũ và chai nước. Mình tập trung ở cổng trường lúc 6 giờ 30."
      },
      {
        "lineNo": 9,
        "role": 1,
        "textEn": "I also have an idea: we could collect old books for children in the mountains.",
        "textVi": "Em có một ý tưởng: mình có thể quyên góp sách cũ cho các em vùng cao."
      },
      {
        "lineNo": 10,
        "role": 0,
        "textEn": "That's a wonderful idea! Let's talk about it at the next meeting.",
        "textVi": "Ý tưởng hay lắm! Mình bàn thêm ở buổi họp tới nhé."
      }
    ]
  },
  {
    "slug": "counseling",
    "zoneId": 0,
    "nameEn": "School Counseling Room",
    "nameVi": "Phòng tư vấn tâm lý học đường",
    "situation": "Học sinh chia sẻ áp lực thi cử, khó khăn khi quản lý thời gian hoặc kết bạn; chuyên viên lắng nghe và gợi ý cách giải quyết.",
    "value": "Học cách gọi tên cảm xúc, xin lời khuyên và lắng nghe bằng tiếng Anh.",
    "roles": [
      {
        "position": 0,
        "nameEn": "School counselor",
        "nameVi": "Chuyên viên tư vấn"
      },
      {
        "position": 1,
        "nameEn": "Student",
        "nameVi": "Học sinh"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "Come in. How are you feeling today?"
      },
      {
        "role": 0,
        "text": "Can you tell me more about it?"
      },
      {
        "role": 0,
        "text": "That sounds {stressful|difficult}. It's normal to feel that way."
      },
      {
        "role": 0,
        "text": "Have you tried {making a study plan|taking short breaks|talking to a friend}?"
      },
      {
        "role": 0,
        "text": "You can come back anytime."
      },
      {
        "role": 1,
        "text": "I feel {stressed|worried|tired} about {exams|my grades|making friends}."
      },
      {
        "role": 1,
        "text": "I can't {sleep well|focus in class}."
      },
      {
        "role": 1,
        "text": "I don't know how to {manage my time|talk to my parents}."
      },
      {
        "role": 1,
        "text": "Can you give me some advice?"
      },
      {
        "role": 1,
        "text": "Thank you. I feel better now."
      }
    ],
    "vocab": [
      {
        "term": "stressed",
        "meaningVi": "căng thẳng"
      },
      {
        "term": "worried",
        "meaningVi": "lo lắng"
      },
      {
        "term": "pressure",
        "meaningVi": "áp lực"
      },
      {
        "term": "advice",
        "meaningVi": "lời khuyên"
      },
      {
        "term": "focus",
        "meaningVi": "tập trung"
      },
      {
        "term": "manage time",
        "meaningVi": "quản lý thời gian"
      },
      {
        "term": "confident",
        "meaningVi": "tự tin"
      },
      {
        "term": "break",
        "meaningVi": "nghỉ giải lao"
      },
      {
        "term": "support",
        "meaningVi": "hỗ trợ"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 0,
        "textEn": "Hi, come in and have a seat. How are you feeling today?",
        "textVi": "Chào em, vào ngồi đi. Hôm nay em thấy thế nào?"
      },
      {
        "lineNo": 2,
        "role": 1,
        "textEn": "Not very good. I feel stressed about the mid-term exams.",
        "textVi": "Không ổn lắm ạ. Em thấy căng thẳng vì kỳ thi giữa kỳ."
      },
      {
        "lineNo": 3,
        "role": 0,
        "textEn": "I understand. Can you tell me more about it?",
        "textVi": "Cô hiểu. Em kể thêm cho cô nghe được không?"
      },
      {
        "lineNo": 4,
        "role": 1,
        "textEn": "I have too many subjects to study, and I can't sleep well.",
        "textVi": "Em phải ôn quá nhiều môn và em ngủ không ngon."
      },
      {
        "lineNo": 5,
        "role": 0,
        "textEn": "That sounds difficult. It's normal to feel that way before exams. Have you tried making a study plan?",
        "textVi": "Nghe vất vả thật. Trước kỳ thi cảm thấy vậy là bình thường. Em đã thử lập kế hoạch học chưa?"
      },
      {
        "lineNo": 6,
        "role": 1,
        "textEn": "No, I usually study whatever I see first.",
        "textVi": "Chưa ạ, em thường thấy môn nào thì học môn đó."
      },
      {
        "lineNo": 7,
        "role": 0,
        "textEn": "Let's make a simple plan together: one or two subjects a day, and a short break every 45 minutes.",
        "textVi": "Mình cùng lập kế hoạch đơn giản nhé: mỗi ngày một hai môn, cứ 45 phút nghỉ ngắn một lần."
      },
      {
        "lineNo": 8,
        "role": 1,
        "textEn": "That sounds easier. Can I come back next week?",
        "textVi": "Nghe dễ hơn rồi ạ. Tuần sau em quay lại được không ạ?"
      },
      {
        "lineNo": 9,
        "role": 0,
        "textEn": "Of course. You can come back anytime.",
        "textVi": "Tất nhiên. Em có thể quay lại bất cứ lúc nào."
      },
      {
        "lineNo": 10,
        "role": 1,
        "textEn": "Thank you. I feel better now.",
        "textVi": "Em cảm ơn cô. Em thấy nhẹ nhõm hơn rồi."
      }
    ]
  },
  {
    "slug": "canteen",
    "zoneId": 0,
    "nameEn": "School Canteen",
    "nameVi": "Căng tin trường",
    "situation": "Giờ ra chơi, học sinh mua đồ ăn, đồ uống ở căng tin: hỏi món và giá, gọi món, hỏi có món chay hay không, trả tiền và nhận tiền thừa; nhân viên căng tin giới thiệu món và tính tiền.",
    "value": "Tự tin gọi món, hỏi giá và trả tiền bằng tiếng Anh; xếp hàng và ứng xử lịch sự nơi đông người.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Canteen staff",
        "nameVi": "Nhân viên căng tin"
      },
      {
        "position": 1,
        "nameEn": "Student",
        "nameVi": "Học sinh (khách mua)"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "What would you like?"
      },
      {
        "role": 0,
        "text": "We have {sticky rice|bread with eggs|noodle soup} today."
      },
      {
        "role": 0,
        "text": "Would you like {something to drink|some fruit}?"
      },
      {
        "role": 0,
        "text": "That's {25,000|30,000|40,000} dong, please."
      },
      {
        "role": 0,
        "text": "Here's your change. Enjoy your meal!"
      },
      {
        "role": 1,
        "text": "Can I have {a bowl of noodle soup|a sandwich|some sticky rice}, please?"
      },
      {
        "role": 1,
        "text": "How much is {the sandwich|a bottle of water|the milk}?"
      },
      {
        "role": 1,
        "text": "Do you have anything {vegetarian|without meat|less spicy}?"
      },
      {
        "role": 1,
        "text": "I'd like {a carton of milk|a bottle of water|an orange juice}, too."
      },
      {
        "role": 1,
        "text": "Here you are. {Thank you|Have a nice day}!"
      }
    ],
    "vocab": [
      {
        "term": "canteen",
        "meaningVi": "căng tin"
      },
      {
        "term": "menu",
        "meaningVi": "thực đơn"
      },
      {
        "term": "sticky rice",
        "meaningVi": "xôi"
      },
      {
        "term": "noodle soup",
        "meaningVi": "mì / bún nước"
      },
      {
        "term": "vegetarian",
        "meaningVi": "món chay"
      },
      {
        "term": "spicy",
        "meaningVi": "cay"
      },
      {
        "term": "queue / line",
        "meaningVi": "hàng (xếp hàng)"
      },
      {
        "term": "change",
        "meaningVi": "tiền thừa"
      },
      {
        "term": "tray",
        "meaningVi": "khay"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 0,
        "textEn": "Hi! What would you like today?",
        "textVi": "Chào em! Hôm nay em muốn ăn gì?"
      },
      {
        "lineNo": 2,
        "role": 1,
        "textEn": "Hi! What do you have for breakfast?",
        "textVi": "Chào cô! Sáng nay căng tin có món gì ạ?"
      },
      {
        "lineNo": 3,
        "role": 0,
        "textEn": "We have sticky rice, bread with eggs and noodle soup.",
        "textVi": "Có xôi, bánh mì trứng và mì nước em nhé."
      },
      {
        "lineNo": 4,
        "role": 1,
        "textEn": "Do you have anything vegetarian?",
        "textVi": "Có món chay không ạ?"
      },
      {
        "lineNo": 5,
        "role": 0,
        "textEn": "Yes, the sticky rice with peanuts is vegetarian.",
        "textVi": "Có, xôi đậu phộng là món chay."
      },
      {
        "lineNo": 6,
        "role": 1,
        "textEn": "Great. Can I have some sticky rice and a carton of milk, please?",
        "textVi": "Tuyệt quá. Cho em một phần xôi và một hộp sữa ạ."
      },
      {
        "lineNo": 7,
        "role": 0,
        "textEn": "Sure. That's 25,000 dong, please.",
        "textVi": "Được em. Của em 25 nghìn đồng."
      },
      {
        "lineNo": 8,
        "role": 1,
        "textEn": "Here you are.",
        "textVi": "Em gửi cô ạ."
      },
      {
        "lineNo": 9,
        "role": 0,
        "textEn": "Thanks. Here's your change. Enjoy your meal!",
        "textVi": "Cảm ơn em. Tiền thừa của em đây. Chúc em ăn ngon!"
      },
      {
        "lineNo": 10,
        "role": 1,
        "textEn": "Thank you!",
        "textVi": "Em cảm ơn cô!"
      }
    ]
  },
  {
    "slug": "library",
    "zoneId": 0,
    "nameEn": "School Library",
    "nameVi": "Thư viện trường",
    "situation": "Học sinh tìm sách, hỏi cách mượn và trả sách, hạn trả, gia hạn hoặc báo làm mất sách; thủ thư hướng dẫn tra cứu, quy định thư viện và làm thủ tục mượn.",
    "value": "Biết hỏi và tìm thông tin, tôn trọng nội quy chung (giữ yên lặng, giữ gìn sách) và hình thành thói quen đọc.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Librarian",
        "nameVi": "Thủ thư"
      },
      {
        "position": 1,
        "nameEn": "Student",
        "nameVi": "Học sinh (bạn đọc)"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "How can I help you?"
      },
      {
        "role": 0,
        "text": "The {science|history|English} books are {on the second floor|next to the window|in aisle three}."
      },
      {
        "role": 0,
        "text": "Can I see your student card, please?"
      },
      {
        "role": 0,
        "text": "You can borrow it for {one week|two weeks}."
      },
      {
        "role": 0,
        "text": "Please keep quiet and take care of the books."
      },
      {
        "role": 1,
        "text": "I'm looking for a book about {space|animals|Vietnamese history}."
      },
      {
        "role": 1,
        "text": "Where can I find {comic books|dictionaries|novels}?"
      },
      {
        "role": 1,
        "text": "Can I borrow {this book|these two books}?"
      },
      {
        "role": 1,
        "text": "When do I have to return it?"
      },
      {
        "role": 1,
        "text": "Can I {renew this book|return it late|use the computer}?"
      }
    ],
    "vocab": [
      {
        "term": "librarian",
        "meaningVi": "thủ thư"
      },
      {
        "term": "borrow",
        "meaningVi": "mượn"
      },
      {
        "term": "return",
        "meaningVi": "trả"
      },
      {
        "term": "renew",
        "meaningVi": "gia hạn"
      },
      {
        "term": "due date",
        "meaningVi": "hạn trả"
      },
      {
        "term": "student card",
        "meaningVi": "thẻ học sinh"
      },
      {
        "term": "shelf / aisle",
        "meaningVi": "kệ sách / lối đi"
      },
      {
        "term": "novel",
        "meaningVi": "tiểu thuyết"
      },
      {
        "term": "keep quiet",
        "meaningVi": "giữ yên lặng"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 1,
        "textEn": "Excuse me. I'm looking for a book about space.",
        "textVi": "Em chào cô ạ. Em đang tìm một cuốn sách về vũ trụ."
      },
      {
        "lineNo": 2,
        "role": 0,
        "textEn": "The science books are on the second floor, next to the window.",
        "textVi": "Sách khoa học ở tầng hai, cạnh cửa sổ em nhé."
      },
      {
        "lineNo": 3,
        "role": 1,
        "textEn": "Thank you. Can I borrow this book?",
        "textVi": "Em cảm ơn cô. Em mượn cuốn này được không ạ?"
      },
      {
        "lineNo": 4,
        "role": 0,
        "textEn": "Of course. Can I see your student card, please?",
        "textVi": "Được chứ. Cho cô xem thẻ học sinh của em nhé."
      },
      {
        "lineNo": 5,
        "role": 1,
        "textEn": "Here it is. When do I have to return it?",
        "textVi": "Dạ đây ạ. Khi nào em phải trả sách ạ?"
      },
      {
        "lineNo": 6,
        "role": 0,
        "textEn": "You can borrow it for two weeks. Please return it by next Friday.",
        "textVi": "Em được mượn hai tuần. Thứ Sáu tuần sau em trả nhé."
      },
      {
        "lineNo": 7,
        "role": 1,
        "textEn": "What if I need it for longer?",
        "textVi": "Nếu em cần đọc lâu hơn thì sao ạ?"
      },
      {
        "lineNo": 8,
        "role": 0,
        "textEn": "You can renew it once. Just bring it back before the due date.",
        "textVi": "Em được gia hạn một lần. Chỉ cần mang sách đến trước hạn trả."
      },
      {
        "lineNo": 9,
        "role": 1,
        "textEn": "Great. Thank you very much!",
        "textVi": "Tuyệt quá. Em cảm ơn cô nhiều ạ!"
      },
      {
        "lineNo": 10,
        "role": 0,
        "textEn": "You're welcome. Please keep quiet in the reading room.",
        "textVi": "Không có gì em. Nhớ giữ yên lặng trong phòng đọc nhé."
      }
    ]
  },
  {
    "slug": "bookstore",
    "zoneId": 1,
    "nameEn": "Bookstore & Stationery Shop",
    "nameVi": "Nhà sách và văn phòng phẩm",
    "situation": "Tìm mua dụng cụ học tập (bút, thước, sổ tay, bìa hồ sơ), hỏi giá, so sánh chất lượng và thanh toán.",
    "value": "Bổ sung nhóm từ vựng đồ dùng học tập học sinh dùng mỗi ngày.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Shop assistant",
        "nameVi": "Nhân viên bán hàng"
      },
      {
        "position": 1,
        "nameEn": "Customer",
        "nameVi": "Khách hàng"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "Can I help you find something?"
      },
      {
        "role": 0,
        "text": "The {notebooks|pens|folders} are in aisle {2|3}."
      },
      {
        "role": 0,
        "text": "This one is {cheaper|thicker|better quality} than that one."
      },
      {
        "role": 0,
        "text": "It's {18,000|25,000} dong."
      },
      {
        "role": 0,
        "text": "How would you like to pay: {cash|card|QR code}?"
      },
      {
        "role": 1,
        "text": "I'm looking for {a ruler|a notebook|a plastic folder}."
      },
      {
        "role": 1,
        "text": "How much is {this|this pen}?"
      },
      {
        "role": 1,
        "text": "Which one is {better|cheaper}?"
      },
      {
        "role": 1,
        "text": "Do you have it in {blue|a bigger size}?"
      },
      {
        "role": 1,
        "text": "I'll take {it|two of them}."
      }
    ],
    "vocab": [
      {
        "term": "stationery",
        "meaningVi": "văn phòng phẩm"
      },
      {
        "term": "ruler",
        "meaningVi": "thước kẻ"
      },
      {
        "term": "notebook",
        "meaningVi": "vở, sổ tay"
      },
      {
        "term": "folder",
        "meaningVi": "bìa hồ sơ"
      },
      {
        "term": "highlighter",
        "meaningVi": "bút dạ quang"
      },
      {
        "term": "eraser",
        "meaningVi": "tẩy"
      },
      {
        "term": "aisle",
        "meaningVi": "dãy kệ"
      },
      {
        "term": "receipt",
        "meaningVi": "hóa đơn"
      },
      {
        "term": "discount",
        "meaningVi": "giảm giá"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 0,
        "textEn": "Hello! Can I help you find something?",
        "textVi": "Chào bạn! Mình giúp bạn tìm gì nhé?"
      },
      {
        "lineNo": 2,
        "role": 1,
        "textEn": "Yes, I'm looking for a notebook and a plastic folder.",
        "textVi": "Vâng, mình đang tìm một quyển vở và một bìa nhựa."
      },
      {
        "lineNo": 3,
        "role": 0,
        "textEn": "They're in aisle 3. Here they are.",
        "textVi": "Ở dãy kệ số 3. Đây nhé."
      },
      {
        "lineNo": 4,
        "role": 1,
        "textEn": "How much is this notebook?",
        "textVi": "Quyển vở này bao nhiêu tiền?"
      },
      {
        "lineNo": 5,
        "role": 0,
        "textEn": "It's 18,000 dong. This one is 25,000, but the paper is thicker.",
        "textVi": "18.000 đồng. Quyển này 25.000 nhưng giấy dày hơn."
      },
      {
        "lineNo": 6,
        "role": 1,
        "textEn": "Which one is better for writing with a gel pen?",
        "textVi": "Quyển nào viết bút gel tốt hơn?"
      },
      {
        "lineNo": 7,
        "role": 0,
        "textEn": "The thicker one. The ink won't go through the paper.",
        "textVi": "Quyển dày hơn. Mực sẽ không thấm qua giấy."
      },
      {
        "lineNo": 8,
        "role": 1,
        "textEn": "OK, I'll take it, and one blue folder, please.",
        "textVi": "Vậy mình lấy quyển đó và một bìa màu xanh."
      },
      {
        "lineNo": 9,
        "role": 0,
        "textEn": "That's 30,000 dong in total. Cash or QR code?",
        "textVi": "Tổng cộng 30.000 đồng. Tiền mặt hay quét mã QR?"
      },
      {
        "lineNo": 10,
        "role": 1,
        "textEn": "QR code, please.",
        "textVi": "Quét mã QR nhé."
      }
    ]
  },
  {
    "slug": "milktea",
    "zoneId": 1,
    "nameEn": "Milk Tea Shop & Bakery",
    "nameVi": "Quán trà sữa và tiệm bánh",
    "situation": "Gọi món, chọn mức đường và đá, chọn topping, hỏi khuyến mãi, yêu cầu mang đi hoặc dùng tại chỗ.",
    "value": "Bối cảnh gần gũi và hấp dẫn với học sinh, giúp các em hào hứng tham gia.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Cashier",
        "nameVi": "Nhân viên thu ngân"
      },
      {
        "position": 1,
        "nameEn": "Customer",
        "nameVi": "Khách hàng"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "Hi! What can I get for you?"
      },
      {
        "role": 0,
        "text": "What size would you like: {medium|large}?"
      },
      {
        "role": 0,
        "text": "How much {sugar|ice} would you like?"
      },
      {
        "role": 0,
        "text": "Would you like any toppings?"
      },
      {
        "role": 0,
        "text": "For here or to go?"
      },
      {
        "role": 1,
        "text": "Can I have a {large|medium} {brown sugar milk tea|matcha latte}, please?"
      },
      {
        "role": 1,
        "text": "{50%|30%} sugar and {less|no} ice, please."
      },
      {
        "role": 1,
        "text": "With {tapioca pearls|cheese foam|grass jelly}, please."
      },
      {
        "role": 1,
        "text": "Do you have any {promotions|combos} today?"
      },
      {
        "role": 1,
        "text": "{To go|For here}, please."
      }
    ],
    "vocab": [
      {
        "term": "order",
        "meaningVi": "gọi món"
      },
      {
        "term": "topping",
        "meaningVi": "topping, đồ thêm"
      },
      {
        "term": "tapioca pearls",
        "meaningVi": "trân châu"
      },
      {
        "term": "sugar level",
        "meaningVi": "mức đường"
      },
      {
        "term": "less ice",
        "meaningVi": "ít đá"
      },
      {
        "term": "to go / takeaway",
        "meaningVi": "mang đi"
      },
      {
        "term": "for here / dine-in",
        "meaningVi": "dùng tại chỗ"
      },
      {
        "term": "promotion",
        "meaningVi": "khuyến mãi"
      },
      {
        "term": "croissant",
        "meaningVi": "bánh sừng bò"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 0,
        "textEn": "Hi! What can I get for you?",
        "textVi": "Chào bạn! Bạn dùng gì ạ?"
      },
      {
        "lineNo": 2,
        "role": 1,
        "textEn": "Can I have a large brown sugar milk tea, please?",
        "textVi": "Cho mình một ly trà sữa đường đen size lớn."
      },
      {
        "lineNo": 3,
        "role": 0,
        "textEn": "Sure. How much sugar would you like?",
        "textVi": "Vâng. Bạn muốn bao nhiêu đường?"
      },
      {
        "lineNo": 4,
        "role": 1,
        "textEn": "Fifty percent sugar and less ice, please.",
        "textVi": "50% đường và ít đá nhé."
      },
      {
        "lineNo": 5,
        "role": 0,
        "textEn": "Would you like any toppings?",
        "textVi": "Bạn có thêm topping không?"
      },
      {
        "lineNo": 6,
        "role": 1,
        "textEn": "With tapioca pearls, please. Do you have any promotions today?",
        "textVi": "Thêm trân châu nhé. Hôm nay có khuyến mãi gì không?"
      },
      {
        "lineNo": 7,
        "role": 0,
        "textEn": "Yes! Buy one drink and get a croissant for 10,000 dong.",
        "textVi": "Có ạ! Mua một ly nước được mua bánh sừng bò giá 10.000 đồng."
      },
      {
        "lineNo": 8,
        "role": 1,
        "textEn": "Great, I'll take a croissant too.",
        "textVi": "Tuyệt, cho mình thêm một cái bánh sừng bò."
      },
      {
        "lineNo": 9,
        "role": 0,
        "textEn": "For here or to go?",
        "textVi": "Bạn dùng tại chỗ hay mang đi?"
      },
      {
        "lineNo": 10,
        "role": 1,
        "textEn": "To go, please.",
        "textVi": "Mang đi nhé."
      }
    ]
  },
  {
    "slug": "pharmacy",
    "zoneId": 1,
    "nameEn": "Pharmacy",
    "nameVi": "Tiệm thuốc tây",
    "situation": "Mua thuốc thông thường (thuốc ho, vitamin, băng cá nhân), hỏi cách dùng và cách bảo quản.",
    "value": "Trang bị kỹ năng chăm sóc sức khỏe bản thân cơ bản trong cuộc sống.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Pharmacist",
        "nameVi": "Dược sĩ"
      },
      {
        "position": 1,
        "nameEn": "Customer",
        "nameVi": "Khách hàng"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "What are your symptoms?"
      },
      {
        "role": 0,
        "text": "Are you allergic to any medicine?"
      },
      {
        "role": 0,
        "text": "Please follow the label: {one spoonful|one tablet} {twice|three times} a day {after meals|before bed}."
      },
      {
        "role": 0,
        "text": "Keep it in a {cool, dry place|the fridge}."
      },
      {
        "role": 0,
        "text": "If you don't feel better in {two|three} days, see a doctor."
      },
      {
        "role": 1,
        "text": "Do you have something for {a cough|a sore throat|a cold}?"
      },
      {
        "role": 1,
        "text": "I need {some plasters|vitamin C|a bandage}."
      },
      {
        "role": 1,
        "text": "How often should I take it?"
      },
      {
        "role": 1,
        "text": "Should I take it {before|after} meals?"
      },
      {
        "role": 1,
        "text": "How should I keep it?"
      }
    ],
    "vocab": [
      {
        "term": "pharmacist",
        "meaningVi": "dược sĩ"
      },
      {
        "term": "cough",
        "meaningVi": "ho"
      },
      {
        "term": "cough syrup",
        "meaningVi": "siro ho"
      },
      {
        "term": "plaster",
        "meaningVi": "băng cá nhân"
      },
      {
        "term": "tablet",
        "meaningVi": "viên thuốc"
      },
      {
        "term": "dosage",
        "meaningVi": "liều dùng"
      },
      {
        "term": "side effect",
        "meaningVi": "tác dụng phụ"
      },
      {
        "term": "allergic",
        "meaningVi": "dị ứng"
      },
      {
        "term": "expiry date",
        "meaningVi": "hạn sử dụng"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 0,
        "textEn": "Good afternoon. How can I help you?",
        "textVi": "Chào bạn. Tôi giúp gì được?"
      },
      {
        "lineNo": 2,
        "role": 1,
        "textEn": "Do you have something for a cough? I've had it for two days.",
        "textVi": "Chị có thuốc ho không ạ? Em bị ho hai ngày rồi."
      },
      {
        "lineNo": 3,
        "role": 0,
        "textEn": "Do you have a fever or a sore throat?",
        "textVi": "Em có sốt hay đau họng không?"
      },
      {
        "lineNo": 4,
        "role": 1,
        "textEn": "Just a sore throat.",
        "textVi": "Chỉ đau họng thôi ạ."
      },
      {
        "lineNo": 5,
        "role": 0,
        "textEn": "Try this cough syrup. Are you allergic to any medicine?",
        "textVi": "Em thử siro ho này. Em có dị ứng thuốc gì không?"
      },
      {
        "lineNo": 6,
        "role": 1,
        "textEn": "No, I'm not. How often should I take it?",
        "textVi": "Không ạ. Em uống mấy lần một ngày ạ?"
      },
      {
        "lineNo": 7,
        "role": 0,
        "textEn": "Follow the label: one spoonful three times a day, after meals.",
        "textVi": "Làm theo nhãn: mỗi lần một thìa, ngày ba lần, sau bữa ăn."
      },
      {
        "lineNo": 8,
        "role": 1,
        "textEn": "How should I keep it?",
        "textVi": "Em bảo quản thế nào ạ?"
      },
      {
        "lineNo": 9,
        "role": 0,
        "textEn": "Keep it in a cool, dry place. If you don't feel better in three days, see a doctor.",
        "textVi": "Để nơi khô mát. Nếu ba ngày không đỡ thì đi khám bác sĩ nhé."
      },
      {
        "lineNo": 10,
        "role": 1,
        "textEn": "OK. I also need some plasters, please.",
        "textVi": "Vâng. Em lấy thêm ít băng cá nhân nữa ạ."
      }
    ]
  },
  {
    "slug": "bike",
    "zoneId": 1,
    "nameEn": "Bike Repair Shop",
    "nameVi": "Tiệm sửa xe đạp, xe điện",
    "situation": "Báo sự cố phương tiện (thủng lốp, hỏng phanh, tuột xích), hỏi chi phí và thời gian sửa xong.",
    "value": "Thực hành xử lý tình huống thường gặp trên đường đi học.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Mechanic",
        "nameVi": "Thợ sửa xe"
      },
      {
        "position": 1,
        "nameEn": "Customer",
        "nameVi": "Khách hàng"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "What's wrong with your bike?"
      },
      {
        "role": 0,
        "text": "Let me have a look."
      },
      {
        "role": 0,
        "text": "The {inner tube|brake cable|chain} needs to be {fixed|replaced}."
      },
      {
        "role": 0,
        "text": "It costs {20,000|60,000} dong."
      },
      {
        "role": 0,
        "text": "It'll be ready in {15 minutes|an hour}."
      },
      {
        "role": 1,
        "text": "My bike has a {flat tyre|broken brake|loose chain}."
      },
      {
        "role": 1,
        "text": "The chain {came off|is making a noise}."
      },
      {
        "role": 1,
        "text": "How much will it cost?"
      },
      {
        "role": 1,
        "text": "How long will it take?"
      },
      {
        "role": 1,
        "text": "Can you also {pump up the tyres|check the brakes|charge the battery}?"
      }
    ],
    "vocab": [
      {
        "term": "flat tyre",
        "meaningVi": "lốp xẹp"
      },
      {
        "term": "inner tube",
        "meaningVi": "săm"
      },
      {
        "term": "puncture",
        "meaningVi": "lỗ thủng"
      },
      {
        "term": "brake",
        "meaningVi": "phanh"
      },
      {
        "term": "chain",
        "meaningVi": "xích"
      },
      {
        "term": "pump",
        "meaningVi": "bơm"
      },
      {
        "term": "battery",
        "meaningVi": "pin, ắc quy"
      },
      {
        "term": "charge",
        "meaningVi": "sạc"
      },
      {
        "term": "replace",
        "meaningVi": "thay mới"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 1,
        "textEn": "Excuse me, can you help me? My bike has a flat tyre.",
        "textVi": "Chú ơi, chú giúp cháu với. Xe cháu bị xẹp lốp."
      },
      {
        "lineNo": 2,
        "role": 0,
        "textEn": "Sure. Let me have a look. There's a nail in it. The inner tube has a puncture.",
        "textVi": "Được. Để chú xem. Có cái đinh này. Săm bị thủng rồi."
      },
      {
        "lineNo": 3,
        "role": 1,
        "textEn": "Can you fix it?",
        "textVi": "Chú sửa được không ạ?"
      },
      {
        "lineNo": 4,
        "role": 0,
        "textEn": "I can patch it or replace the inner tube. A patch is 20,000 dong, a new tube is 60,000.",
        "textVi": "Chú vá được hoặc thay săm. Vá thì 20.000, săm mới 60.000."
      },
      {
        "lineNo": 5,
        "role": 1,
        "textEn": "How long will it take?",
        "textVi": "Mất bao lâu ạ?"
      },
      {
        "lineNo": 6,
        "role": 0,
        "textEn": "A patch takes about 15 minutes.",
        "textVi": "Vá thì khoảng 15 phút."
      },
      {
        "lineNo": 7,
        "role": 1,
        "textEn": "OK, please patch it. And the chain is making a noise too.",
        "textVi": "Vâng, chú vá giúp cháu. Xích cũng đang kêu nữa ạ."
      },
      {
        "lineNo": 8,
        "role": 0,
        "textEn": "It needs some oil. I'll do it for free.",
        "textVi": "Cần tra ít dầu. Chú làm miễn phí."
      },
      {
        "lineNo": 9,
        "role": 1,
        "textEn": "Thank you! I have to get to school by seven.",
        "textVi": "Cháu cảm ơn! Cháu phải đến trường trước bảy giờ."
      },
      {
        "lineNo": 10,
        "role": 0,
        "textEn": "No problem. It'll be ready in 15 minutes.",
        "textVi": "Không sao. 15 phút là xong."
      }
    ]
  },
  {
    "slug": "bus",
    "zoneId": 1,
    "nameEn": "Bus Stop",
    "nameVi": "Trạm xe buýt",
    "situation": "Hỏi tuyến xe về nhà hoặc đến trường, hỏi giá vé, xin nhường chỗ, hỏi điểm dừng kế tiếp.",
    "value": "Tự tin khi sử dụng phương tiện giao thông công cộng.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Bus attendant",
        "nameVi": "Nhân viên xe buýt"
      },
      {
        "position": 1,
        "nameEn": "Passenger",
        "nameVi": "Hành khách"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "Where are you going?"
      },
      {
        "role": 0,
        "text": "Take bus number {15|03}. It stops {near|in front of} the {library|market}."
      },
      {
        "role": 0,
        "text": "It's {8,000|10,000} dong. It's cheaper with a {student monthly pass|student card}."
      },
      {
        "role": 0,
        "text": "The next stop is {the market|the train station}."
      },
      {
        "role": 0,
        "text": "Please {move to the back|hold on tight}."
      },
      {
        "role": 1,
        "text": "Which bus goes to {the city library|the city centre}?"
      },
      {
        "role": 1,
        "text": "How often does the bus come?"
      },
      {
        "role": 1,
        "text": "How much is the ticket?"
      },
      {
        "role": 1,
        "text": "Can you tell me when we get to {the library|my stop}?"
      },
      {
        "role": 1,
        "text": "Excuse me, would you like to sit here?"
      }
    ],
    "vocab": [
      {
        "term": "bus route",
        "meaningVi": "tuyến xe"
      },
      {
        "term": "bus stop",
        "meaningVi": "điểm dừng"
      },
      {
        "term": "ticket",
        "meaningVi": "vé"
      },
      {
        "term": "monthly pass",
        "meaningVi": "vé tháng"
      },
      {
        "term": "fare",
        "meaningVi": "giá vé"
      },
      {
        "term": "get on / get off",
        "meaningVi": "lên xe / xuống xe"
      },
      {
        "term": "next stop",
        "meaningVi": "điểm dừng tiếp theo"
      },
      {
        "term": "priority seat",
        "meaningVi": "ghế ưu tiên"
      },
      {
        "term": "transfer",
        "meaningVi": "chuyển tuyến"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 1,
        "textEn": "Excuse me, which bus goes to the city library?",
        "textVi": "Anh ơi, xe nào đi đến thư viện thành phố ạ?"
      },
      {
        "lineNo": 2,
        "role": 0,
        "textEn": "Take bus number 15. It stops in front of the library.",
        "textVi": "Em đi xe số 15. Xe dừng ngay trước thư viện."
      },
      {
        "lineNo": 3,
        "role": 1,
        "textEn": "How often does it come?",
        "textVi": "Bao lâu thì có một chuyến ạ?"
      },
      {
        "lineNo": 4,
        "role": 0,
        "textEn": "Every 15 minutes. Here it comes. Where are you going?",
        "textVi": "15 phút một chuyến. Xe đến rồi kìa. Em đi đâu?"
      },
      {
        "lineNo": 5,
        "role": 1,
        "textEn": "To the city library. How much is the ticket?",
        "textVi": "Đến thư viện thành phố ạ. Vé bao nhiêu tiền ạ?"
      },
      {
        "lineNo": 6,
        "role": 0,
        "textEn": "It's 8,000 dong. It's cheaper with a student monthly pass.",
        "textVi": "8.000 đồng. Có vé tháng học sinh thì rẻ hơn."
      },
      {
        "lineNo": 7,
        "role": 1,
        "textEn": "One ticket, please. Can you tell me when we get to the library?",
        "textVi": "Cho em một vé. Đến thư viện anh báo em với ạ."
      },
      {
        "lineNo": 8,
        "role": 0,
        "textEn": "Sure. It's about six stops. Please move to the back.",
        "textVi": "Được. Khoảng sáu điểm dừng nữa. Em đi xuống phía cuối xe nhé."
      },
      {
        "lineNo": 9,
        "role": 1,
        "textEn": "Thank you. I'll get off at the library.",
        "textVi": "Em cảm ơn. Em sẽ xuống ở thư viện."
      }
    ]
  },
  {
    "slug": "clothes",
    "zoneId": 1,
    "nameEn": "Clothes Shop",
    "nameVi": "Tiệm quần áo",
    "situation": "Tìm mua quần áo, hỏi cỡ, xin thử đồ, đổi màu hoặc cỡ khác, hỏi chính sách đổi trả.",
    "value": "Luyện mô tả trang phục, kích cỡ và thương lượng khi mua sắm.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Shop assistant",
        "nameVi": "Nhân viên bán hàng"
      },
      {
        "position": 1,
        "nameEn": "Customer",
        "nameVi": "Khách hàng"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "Are you looking for anything in particular?"
      },
      {
        "role": 0,
        "text": "What size are you: {S|M|L}?"
      },
      {
        "role": 0,
        "text": "The fitting room is {over there|on the left}."
      },
      {
        "role": 0,
        "text": "It {looks great on you|is a bit too big}."
      },
      {
        "role": 0,
        "text": "It's {20%|30%} off today."
      },
      {
        "role": 1,
        "text": "I'm looking for {a T-shirt|a hoodie|a pair of jeans}."
      },
      {
        "role": 1,
        "text": "Can I try it on?"
      },
      {
        "role": 1,
        "text": "Do you have this in {a larger size|black}?"
      },
      {
        "role": 1,
        "text": "It's a bit too {tight|long|loose}."
      },
      {
        "role": 1,
        "text": "Can I exchange it if it doesn't fit?"
      }
    ],
    "vocab": [
      {
        "term": "size",
        "meaningVi": "cỡ"
      },
      {
        "term": "fitting room",
        "meaningVi": "phòng thử đồ"
      },
      {
        "term": "try on",
        "meaningVi": "mặc thử"
      },
      {
        "term": "tight",
        "meaningVi": "chật"
      },
      {
        "term": "loose",
        "meaningVi": "rộng"
      },
      {
        "term": "hoodie",
        "meaningVi": "áo nỉ có mũ"
      },
      {
        "term": "jeans",
        "meaningVi": "quần bò"
      },
      {
        "term": "exchange",
        "meaningVi": "đổi hàng"
      },
      {
        "term": "on sale",
        "meaningVi": "đang giảm giá"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 0,
        "textEn": "Hi! Are you looking for anything in particular?",
        "textVi": "Chào bạn! Bạn đang tìm món gì không?"
      },
      {
        "lineNo": 2,
        "role": 1,
        "textEn": "Yes, I'm looking for a hoodie for the school trip.",
        "textVi": "Vâng, mình tìm một chiếc áo hoodie để đi dã ngoại với trường."
      },
      {
        "lineNo": 3,
        "role": 0,
        "textEn": "These are new. What size are you?",
        "textVi": "Mẫu này mới về. Bạn mặc cỡ nào?"
      },
      {
        "lineNo": 4,
        "role": 1,
        "textEn": "Medium, I think. Can I try this grey one on?",
        "textVi": "Chắc là cỡ M. Mình thử chiếc màu xám này được không?"
      },
      {
        "lineNo": 5,
        "role": 0,
        "textEn": "Sure. The fitting room is over there.",
        "textVi": "Được chứ. Phòng thử đồ ở đằng kia."
      },
      {
        "lineNo": 6,
        "role": 1,
        "textEn": "Hmm, it's a bit tight. Do you have it in large?",
        "textVi": "Hơi chật. Có cỡ L không bạn?"
      },
      {
        "lineNo": 7,
        "role": 0,
        "textEn": "Here you are. It looks great on you!",
        "textVi": "Đây ạ. Bạn mặc đẹp lắm!"
      },
      {
        "lineNo": 8,
        "role": 1,
        "textEn": "Thanks. How much is it?",
        "textVi": "Cảm ơn. Bao nhiêu tiền vậy?"
      },
      {
        "lineNo": 9,
        "role": 0,
        "textEn": "It's 250,000 dong, but it's 20% off today, so 200,000.",
        "textVi": "250.000 đồng, hôm nay giảm 20% nên còn 200.000."
      },
      {
        "lineNo": 10,
        "role": 1,
        "textEn": "Can I exchange it if it doesn't fit?",
        "textVi": "Nếu không vừa thì mình đổi được không?"
      },
      {
        "lineNo": 11,
        "role": 0,
        "textEn": "Yes, within seven days. Please keep the receipt.",
        "textVi": "Được, trong vòng bảy ngày. Bạn giữ hóa đơn nhé."
      }
    ]
  },
  {
    "slug": "fruit",
    "zoneId": 1,
    "nameEn": "Fruit Shop",
    "nameVi": "Tiệm trái cây",
    "situation": "Hỏi giá, hỏi độ chín và độ ngọt, chọn số lượng theo cân, xin bớt giá và nhận tiền thừa.",
    "value": "Luyện số đếm, đơn vị đo và cách mặc cả lịch sự.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Fruit seller",
        "nameVi": "Người bán hàng"
      },
      {
        "position": 1,
        "nameEn": "Customer",
        "nameVi": "Khách hàng"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "These {mangoes|oranges} are very {sweet|fresh} today."
      },
      {
        "role": 0,
        "text": "They're {40,000|60,000} dong a kilo."
      },
      {
        "role": 0,
        "text": "How many would you like?"
      },
      {
        "role": 0,
        "text": "Anything else?"
      },
      {
        "role": 0,
        "text": "Here's your change."
      },
      {
        "role": 1,
        "text": "How much are the {mangoes|grapes|apples}?"
      },
      {
        "role": 1,
        "text": "Are they {sweet|ripe|fresh}?"
      },
      {
        "role": 1,
        "text": "Can I have {half a kilo|one kilo|three of these}, please?"
      },
      {
        "role": 1,
        "text": "Can you give me a discount?"
      },
      {
        "role": 1,
        "text": "Could you choose some ripe ones for me?"
      }
    ],
    "vocab": [
      {
        "term": "ripe",
        "meaningVi": "chín"
      },
      {
        "term": "fresh",
        "meaningVi": "tươi"
      },
      {
        "term": "sweet",
        "meaningVi": "ngọt"
      },
      {
        "term": "sour",
        "meaningVi": "chua"
      },
      {
        "term": "a kilo",
        "meaningVi": "một cân"
      },
      {
        "term": "half a kilo",
        "meaningVi": "nửa cân"
      },
      {
        "term": "bunch",
        "meaningVi": "nải, chùm"
      },
      {
        "term": "watermelon",
        "meaningVi": "dưa hấu"
      },
      {
        "term": "change",
        "meaningVi": "tiền thừa"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 1,
        "textEn": "Hello! How much are the mangoes?",
        "textVi": "Cô ơi, xoài bao nhiêu tiền ạ?"
      },
      {
        "lineNo": 2,
        "role": 0,
        "textEn": "Forty thousand dong a kilo. They're very sweet today.",
        "textVi": "40.000 đồng một cân. Hôm nay xoài ngọt lắm."
      },
      {
        "lineNo": 3,
        "role": 1,
        "textEn": "Are they ripe?",
        "textVi": "Chín chưa ạ?"
      },
      {
        "lineNo": 4,
        "role": 0,
        "textEn": "These are ready to eat. Those green ones are better for tomorrow.",
        "textVi": "Mấy quả này ăn được luôn. Mấy quả xanh kia để mai ăn thì ngon."
      },
      {
        "lineNo": 5,
        "role": 1,
        "textEn": "Can I have one kilo of the ripe ones, please?",
        "textVi": "Cô cho cháu một cân quả chín ạ."
      },
      {
        "lineNo": 6,
        "role": 0,
        "textEn": "Sure. Anything else?",
        "textVi": "Được. Lấy gì nữa không cháu?"
      },
      {
        "lineNo": 7,
        "role": 1,
        "textEn": "Half a kilo of grapes. Can you give me a discount?",
        "textVi": "Nửa cân nho ạ. Cô bớt cho cháu được không?"
      },
      {
        "lineNo": 8,
        "role": 0,
        "textEn": "Grapes are 80,000 a kilo, so 40,000. I'll give you both for 75,000.",
        "textVi": "Nho 80.000 một cân, nửa cân là 40.000. Cô lấy cả hai 75.000 thôi."
      },
      {
        "lineNo": 9,
        "role": 1,
        "textEn": "Great, here's 100,000.",
        "textVi": "Hay quá, cháu gửi 100.000 ạ."
      },
      {
        "lineNo": 10,
        "role": 0,
        "textEn": "Here's your change, 25,000. Enjoy!",
        "textVi": "Cô trả lại 25.000. Ăn ngon nhé!"
      }
    ]
  },
  {
    "slug": "hair",
    "zoneId": 1,
    "nameEn": "Hair Salon",
    "nameVi": "Tiệm làm tóc",
    "situation": "Mô tả kiểu tóc muốn cắt, độ dài, hỏi giá cắt và gội, đặt lịch hẹn.",
    "value": "Luyện mô tả ngoại hình, độ dài và đưa ra yêu cầu cụ thể.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Hairdresser",
        "nameVi": "Thợ làm tóc"
      },
      {
        "position": 1,
        "nameEn": "Customer",
        "nameVi": "Khách hàng"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "How would you like your hair today?"
      },
      {
        "role": 0,
        "text": "Just a trim, or a new style?"
      },
      {
        "role": 0,
        "text": "How short: {one centimetre|about two centimetres}?"
      },
      {
        "role": 0,
        "text": "Would you like a {wash|blow-dry} too?"
      },
      {
        "role": 0,
        "text": "Take a look in the mirror. Is it OK?"
      },
      {
        "role": 1,
        "text": "I'd like a {haircut|trim|new style}, please."
      },
      {
        "role": 1,
        "text": "Not too short, please."
      },
      {
        "role": 1,
        "text": "Can you cut {the sides|the fringe} a bit shorter?"
      },
      {
        "role": 1,
        "text": "How much is {a haircut|a wash}?"
      },
      {
        "role": 1,
        "text": "Do I need to book an appointment?"
      }
    ],
    "vocab": [
      {
        "term": "haircut",
        "meaningVi": "cắt tóc"
      },
      {
        "term": "trim",
        "meaningVi": "tỉa"
      },
      {
        "term": "fringe / bangs",
        "meaningVi": "tóc mái"
      },
      {
        "term": "sides",
        "meaningVi": "hai bên"
      },
      {
        "term": "layers",
        "meaningVi": "tỉa tầng"
      },
      {
        "term": "wash",
        "meaningVi": "gội"
      },
      {
        "term": "blow-dry",
        "meaningVi": "sấy"
      },
      {
        "term": "mirror",
        "meaningVi": "gương"
      },
      {
        "term": "appointment",
        "meaningVi": "lịch hẹn"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 0,
        "textEn": "Hi! How would you like your hair today?",
        "textVi": "Chào em! Hôm nay em muốn làm tóc thế nào?"
      },
      {
        "lineNo": 2,
        "role": 1,
        "textEn": "I'd like a haircut, please. Not too short.",
        "textVi": "Em muốn cắt tóc ạ. Đừng ngắn quá."
      },
      {
        "lineNo": 3,
        "role": 0,
        "textEn": "Just a trim, or a new style?",
        "textVi": "Chỉ tỉa thôi hay đổi kiểu mới?"
      },
      {
        "lineNo": 4,
        "role": 1,
        "textEn": "A trim, but can you cut the fringe a bit shorter? It goes into my eyes.",
        "textVi": "Tỉa thôi ạ, nhưng cắt tóc mái ngắn hơn chút nhé. Nó chọc vào mắt em."
      },
      {
        "lineNo": 5,
        "role": 0,
        "textEn": "Sure. About two centimetres?",
        "textVi": "Được. Khoảng hai phân nhé?"
      },
      {
        "lineNo": 6,
        "role": 1,
        "textEn": "Yes, that's fine. How much is a wash?",
        "textVi": "Vâng ạ. Gội đầu bao nhiêu tiền ạ?"
      },
      {
        "lineNo": 7,
        "role": 0,
        "textEn": "A haircut is 60,000 dong, and a wash is 20,000.",
        "textVi": "Cắt 60.000 đồng, gội 20.000."
      },
      {
        "lineNo": 8,
        "role": 1,
        "textEn": "OK, a wash too, please.",
        "textVi": "Vâng, gội luôn giúp em."
      },
      {
        "lineNo": 9,
        "role": 0,
        "textEn": "All done. Take a look in the mirror. Is it OK?",
        "textVi": "Xong rồi. Em soi gương xem được chưa?"
      },
      {
        "lineNo": 10,
        "role": 1,
        "textEn": "It looks great. Thank you!",
        "textVi": "Đẹp lắm ạ. Em cảm ơn!"
      }
    ]
  },
  {
    "slug": "post",
    "zoneId": 2,
    "nameEn": "Post Office & Pickup Point",
    "nameVi": "Bưu điện và điểm nhận hàng",
    "situation": "Gửi thư hoặc bưu phẩm, hỏi phí và thời gian giao, kiểm tra mã vận đơn, nhận hàng đặt online.",
    "value": "Làm quen với thủ tục dịch vụ công và từ vựng giao nhận hàng.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Post office clerk",
        "nameVi": "Nhân viên bưu điện"
      },
      {
        "position": 1,
        "nameEn": "Customer",
        "nameVi": "Khách hàng"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "What would you like to send?"
      },
      {
        "role": 0,
        "text": "Please put it on the scale."
      },
      {
        "role": 0,
        "text": "{Standard|Express} delivery takes {3 to 5 days|1 to 2 days}."
      },
      {
        "role": 0,
        "text": "Can I see your {order code|ID card}, please?"
      },
      {
        "role": 0,
        "text": "Here's your tracking number."
      },
      {
        "role": 1,
        "text": "I'd like to send {a letter|this parcel} to {Ha Noi|Da Nang}."
      },
      {
        "role": 1,
        "text": "How long will it take?"
      },
      {
        "role": 1,
        "text": "How much is {standard|express} delivery?"
      },
      {
        "role": 1,
        "text": "I'm here to pick up an online order."
      },
      {
        "role": 1,
        "text": "Can you check this tracking number for me?"
      }
    ],
    "vocab": [
      {
        "term": "parcel",
        "meaningVi": "bưu phẩm"
      },
      {
        "term": "letter",
        "meaningVi": "thư"
      },
      {
        "term": "envelope",
        "meaningVi": "phong bì"
      },
      {
        "term": "stamp",
        "meaningVi": "tem"
      },
      {
        "term": "scale",
        "meaningVi": "cân"
      },
      {
        "term": "express",
        "meaningVi": "chuyển phát nhanh"
      },
      {
        "term": "tracking number",
        "meaningVi": "mã vận đơn"
      },
      {
        "term": "pick up",
        "meaningVi": "nhận hàng"
      },
      {
        "term": "sender / receiver",
        "meaningVi": "người gửi / người nhận"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 0,
        "textEn": "Good morning. What can I do for you?",
        "textVi": "Chào em. Chị giúp gì được em?"
      },
      {
        "lineNo": 2,
        "role": 1,
        "textEn": "I'd like to send this parcel to Da Nang.",
        "textVi": "Em muốn gửi bưu phẩm này vào Đà Nẵng ạ."
      },
      {
        "lineNo": 3,
        "role": 0,
        "textEn": "Please put it on the scale. It's 1.2 kilos. What's inside?",
        "textVi": "Em đặt lên cân nhé. 1,2 cân. Bên trong có gì?"
      },
      {
        "lineNo": 4,
        "role": 1,
        "textEn": "Some books and a T-shirt for my cousin.",
        "textVi": "Mấy quyển sách và một cái áo cho em họ em ạ."
      },
      {
        "lineNo": 5,
        "role": 0,
        "textEn": "Standard delivery takes three to five days and costs 35,000 dong. Express takes one or two days and costs 60,000.",
        "textVi": "Gửi thường mất 3 đến 5 ngày, giá 35.000 đồng. Chuyển nhanh 1 đến 2 ngày, giá 60.000."
      },
      {
        "lineNo": 6,
        "role": 1,
        "textEn": "Standard, please. I'm also here to pick up an online order.",
        "textVi": "Gửi thường ạ. Em cũng đến nhận một đơn hàng online."
      },
      {
        "lineNo": 7,
        "role": 0,
        "textEn": "Can I see your order code and ID card, please?",
        "textVi": "Cho chị xem mã đơn và căn cước của em nhé."
      },
      {
        "lineNo": 8,
        "role": 1,
        "textEn": "Here you are.",
        "textVi": "Đây ạ."
      },
      {
        "lineNo": 9,
        "role": 0,
        "textEn": "Here's your package. And this is the tracking number for your parcel.",
        "textVi": "Hàng của em đây. Còn đây là mã vận đơn cho bưu phẩm em gửi."
      },
      {
        "lineNo": 10,
        "role": 1,
        "textEn": "Thank you!",
        "textVi": "Em cảm ơn chị!"
      }
    ]
  },
  {
    "slug": "infodesk",
    "zoneId": 2,
    "nameEn": "Park & Tourist Information Desk",
    "nameVi": "Quầy thông tin công viên, điểm du lịch",
    "situation": "Hỏi vị trí nhà vệ sinh, khu vui chơi, xin bản đồ, hỏi giờ mở và đóng cửa, hỏi giá vé dịch vụ.",
    "value": "Luyện hỏi và chỉ đường, đọc thông tin giờ giấc và giá vé.",
    "roles": [
      {
        "position": 0,
        "nameEn": "Information officer",
        "nameVi": "Nhân viên quầy thông tin"
      },
      {
        "position": 1,
        "nameEn": "Visitor",
        "nameVi": "Khách tham quan"
      }
    ],
    "phrases": [
      {
        "role": 0,
        "text": "Here's a map of the park."
      },
      {
        "role": 0,
        "text": "The {restroom|playground|food court} is {next to|behind} the {fountain|lake}."
      },
      {
        "role": 0,
        "text": "We're open from {6 a.m.|8 a.m.} to {9 p.m.|6 p.m.}."
      },
      {
        "role": 0,
        "text": "The {water show|boat ride} starts at {7:30 p.m.|3 p.m.}."
      },
      {
        "role": 0,
        "text": "Enjoy your visit!"
      },
      {
        "role": 1,
        "text": "Excuse me, where is the {restroom|playground|first-aid station}?"
      },
      {
        "role": 1,
        "text": "Can I have a map, please?"
      },
      {
        "role": 1,
        "text": "What time does the park {open|close}?"
      },
      {
        "role": 1,
        "text": "Is there {a lost and found|a place to eat} here?"
      },
      {
        "role": 1,
        "text": "How much is the {boat ride|ticket} for students?"
      }
    ],
    "vocab": [
      {
        "term": "information desk",
        "meaningVi": "quầy thông tin"
      },
      {
        "term": "map",
        "meaningVi": "bản đồ"
      },
      {
        "term": "restroom",
        "meaningVi": "nhà vệ sinh"
      },
      {
        "term": "playground",
        "meaningVi": "khu vui chơi"
      },
      {
        "term": "entrance / exit",
        "meaningVi": "lối vào / lối ra"
      },
      {
        "term": "opening hours",
        "meaningVi": "giờ mở cửa"
      },
      {
        "term": "ticket counter",
        "meaningVi": "quầy vé"
      },
      {
        "term": "fountain",
        "meaningVi": "đài phun nước"
      },
      {
        "term": "on foot",
        "meaningVi": "đi bộ"
      }
    ],
    "dialogue": [
      {
        "lineNo": 1,
        "role": 1,
        "textEn": "Excuse me, can I have a map of the park, please?",
        "textVi": "Chị ơi, cho em xin bản đồ công viên ạ."
      },
      {
        "lineNo": 2,
        "role": 0,
        "textEn": "Of course. Here you are. We're here, at the main gate.",
        "textVi": "Tất nhiên. Của em đây. Mình đang ở đây, cổng chính."
      },
      {
        "lineNo": 3,
        "role": 1,
        "textEn": "Where is the restroom?",
        "textVi": "Nhà vệ sinh ở đâu ạ?"
      },
      {
        "lineNo": 4,
        "role": 0,
        "textEn": "Go past the fountain. It's next to the food court.",
        "textVi": "Em đi qua đài phun nước. Nó ở cạnh khu ăn uống."
      },
      {
        "lineNo": 5,
        "role": 1,
        "textEn": "And where is the playground?",
        "textVi": "Còn khu vui chơi ở đâu ạ?"
      },
      {
        "lineNo": 6,
        "role": 0,
        "textEn": "Behind the lake. It takes about five minutes on foot.",
        "textVi": "Sau hồ. Đi bộ khoảng năm phút."
      },
      {
        "lineNo": 7,
        "role": 1,
        "textEn": "What time does the park close?",
        "textVi": "Mấy giờ công viên đóng cửa ạ?"
      },
      {
        "lineNo": 8,
        "role": 0,
        "textEn": "We're open from 6 a.m. to 9 p.m. The water show starts at 7:30 tonight.",
        "textVi": "Công viên mở từ 6 giờ sáng đến 9 giờ tối. Nhạc nước bắt đầu lúc 7 giờ 30 tối nay."
      },
      {
        "lineNo": 9,
        "role": 1,
        "textEn": "Great! How much is the boat ride for students?",
        "textVi": "Tuyệt! Đi thuyền cho học sinh giá bao nhiêu ạ?"
      },
      {
        "lineNo": 10,
        "role": 0,
        "textEn": "It's 20,000 dong with a student card. Enjoy your visit!",
        "textVi": "20.000 đồng nếu có thẻ học sinh. Chúc em tham quan vui vẻ!"
      }
    ]
  }
];

export function findStation(slug: string): RolePlayStation | undefined {
  return ROLEPLAY_STATIONS.find((s) => s.slug === slug);
}
