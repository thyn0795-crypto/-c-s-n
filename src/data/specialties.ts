import heroCuuLongImg from '../assets/images/hero_cuu_long_feast_1797179129360.jpg';
import bunNuocLeoImg from '../assets/images/mon_bun_nuoc_leo_1797179130374.jpg';
import duaSapImg from '../assets/images/mon_dua_sap_cau_ke_1797179130227.jpg';
import banhTetImg from '../assets/images/mon_banh_tet_tra_cuon_1797179129247.jpg';
import caLocImg from '../assets/images/mon_ca_loc_nuong_trui_1797179129597.jpg';
import thanhTraImg from '../assets/images/mon_thanh_tra_vinh_long_1797179129751.jpg';

export type RegionFilter = 'all' | 'tra-vinh' | 'vinh-long';

export interface SpecialtyDish {
  id: string;
  name: string;
  region: 'tra-vinh' | 'vinh-long';
  regionLabel: string;
  category: string;
  origin: string;
  shortDesc: string;
  fullDesc: string;
  enjoymentTip: string;
  imageUrl: string;
  imageCaption: string;
}

export const HERO_IMAGE = {
  url: heroCuuLongImg,
  alt: 'Mâm đặc sản miền Tây sông nước Trà Vinh và Vĩnh Long bên dòng sông Cửu Long',
  caption: 'Fig. 01 — Bữa cơm miệt vườn sông nước Trà Vinh – Vĩnh Long dưới nắng chiều Cửu Long',
};

export const SPECIALTIES: SpecialtyDish[] = [
  {
    id: 'bun-nuoc-leo-tra-vinh',
    name: 'Bún Nước Lèo Trà Vinh',
    region: 'tra-vinh',
    regionLabel: 'Trà Vinh',
    category: 'Món nước truyền thống',
    origin: 'Thành phố Trà Vinh & vùng đồng bào Khmer',
    shortDesc:
      'Nước dùng trong thanh từ mắm bò hóc, sả tươi và ngải bún, ăn kèm tôm đồng, thịt heo quay giòn bì cùng rau ghém đặc trưng.',
    fullDesc:
      'Bún nước lèo là linh hồn ẩm thực giao thoa Kinh – Khmer – Hoa tại Trà Vinh. Khác với bún mắm đậm đặc ở nhiều nơi, nước lèo Trà Vinh được nấu khéo léo từ mắm bò hóc lọc kỹ, kết hợp củ ngải bún, sả đập dập và nước dừa tươi tạo nên vị ngọt thanh, hương thơm nồng nàn mà không gắt.',
    enjoymentTip:
      'Thưởng thức nóng cùng bắp chuối bào mỏng, cọng bông súng, hẹ lá, vắt thêm lát chanh và vài khoanh ớt hiểm.',
    imageUrl: bunNuocLeoImg,
    imageCaption: 'Fig. 02 — Tô bún nước lèo Trà Vinh với heo quay, tôm tươi và rau ghém',
  },
  {
    id: 'dua-sap-cau-ke',
    name: 'Dừa Sáp Cầu Kè',
    region: 'tra-vinh',
    regionLabel: 'Trà Vinh',
    category: 'Tráng miệng & Quà biếu',
    origin: 'Huyện Cầu Kè, Trà Vinh',
    shortDesc:
      'Cơm dừa dày mềm dẻo như kem sữa, nước dừa sánh đặc thơm lừng, dầm cùng đá bào, đường thốt nốt và đậu phộng rang.',
    fullDesc:
      'Được mệnh danh là “báu vật” của đất Cầu Kè, dừa sáp chỉ cho trái đạt độ sáp chuẩn trên vùng thổ nhưỡng ven sông Hậu. Khi bổ đôi, phần cơm dừa dày gần kín gáo, mềm mịn, dẻo thơm và béo thanh tự nhiên mà không loài dừa nào sánh kịp.',
    enjoymentTip:
      'Nạo cơm dừa dầm chung với sữa đặc, chút nước đường thốt nốt hoặc siro, thêm đá xay nhuyễn và đậu phộng giã dập.',
    imageUrl: duaSapImg,
    imageCaption: 'Fig. 03 — Dừa sáp Cầu Kè cơm dày dẻo béo kết hợp đá bào đậu phộng',
  },
  {
    id: 'banh-tet-tra-cuon',
    name: 'Bánh Tét Trà Cuôn',
    region: 'tra-vinh',
    regionLabel: 'Trà Vinh',
    category: 'Bánh truyền thống',
    origin: 'Làng nghề Trà Cuôn, xã Kim Hòa, Cầu Ngang',
    shortDesc:
      'Lớp nếp sáp xanh mướt màu lá bồ ngót và lá dứa, ôm trọn nhân đậu xanh bùi, trứng muối đỏ cam và thịt ba rọi ướp đậm đà.',
    fullDesc:
      'Từ lâu, bánh tét Trà Cuôn đã vượt khỏi phạm vi lễ Tết để trở thành đặc sản nổi tiếng quanh năm của Trà Vinh. Bí quyết nằm ở gạo nếp sáp dẻo thơm ngâm nước cốt lá bồ ngót giã tay tạo sắc xanh tự nhiên, gói chặt bằng dây lạt tre và nấu suốt nhiều giờ trên bếp củi.',
    enjoymentTip:
      'Cắt khoanh dày bằng dây lạt, dùng kèm củ cải muối chua ngọt hoặc chấm nhẹ nước mắm nhĩ ớt tỏi.',
    imageUrl: banhTetImg,
    imageCaption: 'Fig. 04 — Khoanh bánh tét Trà Cuôn xanh mướt lá dứa, nhân trứng muối ba rọi',
  },
  {
    id: 'ca-loc-nuong-trui-vinh-long',
    name: 'Cá Lóc Nướng Trui Vĩnh Long',
    region: 'vinh-long',
    regionLabel: 'Vĩnh Long',
    category: 'Món đồng quê trứ danh',
    origin: 'Cù lao An Bình & miệt vườn Vĩnh Long',
    shortDesc:
      'Cá lóc đồng nướng rơm chín tới giữ trọn vị ngọt thịt, phủ mỡ hành béo thơm, đậu phộng rang, cuốn bánh tráng rau vườn.',
    fullDesc:
      'Món ăn mang đậm phong vị khai phá vùng đất phương Nam. Cá lóc đồng tươi nguyên con không cần tẩm ướp cầu kỳ, xiên que tre cắm xuống đất rồi phủ rơm khô đốt lửa hồng. Lớp vảy cháy xém được cạo sạch để lộ thớ thịt trắng ngần, ngọt lịm hương đồng nội.',
    enjoymentTip:
      'Cuốn cùng bánh tráng Cù Lao Mây, khế chua, chuối chát, rau thơm hái vườn và chấm mắm nêm pha thơm băm hoặc nước mắm me.',
    imageUrl: caLocImg,
    imageCaption: 'Fig. 05 — Cá lóc nướng trui phủ mỡ hành, đậu phộng ăn kèm bánh tráng rau sống',
  },
  {
    id: 'thanh-tra-chom-chom-vinh-long',
    name: 'Thanh Trà & Chôm Chôm Cù Lao',
    region: 'vinh-long',
    regionLabel: 'Vĩnh Long',
    category: 'Trái cây miệt vườn OCOP',
    origin: 'Thị xã Bình Minh & Cù lao An Bình, Vĩnh Long',
    shortDesc:
      'Thanh trà Bình Minh vàng ươm hương thơm dịu kết hợp chôm chôm Java cù lao tróc hột, giòn ngọt đậm vị phù sa sông Tiền.',
    fullDesc:
      'Nằm giữa hai dòng sông Tiền và sông Hậu, Vĩnh Long hiện nay là thủ phủ trái cây đặc sản trứ danh. Thanh trà Bình Minh có hai loại chua và ngọt thanh, vỏ mỏng mọng nước; trong khi chôm chôm Cù Lao An Bình vào mùa rực đỏ cả triền cù lao, thu hút du khách trải nghiệm hái trái tại vườn.',
    enjoymentTip:
      'Thanh trà chín dùng tươi hoặc dầm đá đường giải nhiệt; thanh trà xanh chấm muối ớt tôm giã nhuyễn cực kỳ bắt vị.',
    imageUrl: thanhTraImg,
    imageCaption: 'Fig. 06 — Rổ thanh trà Bình Minh vàng óng cùng chôm chôm đỏ tươi cù lao',
  },
];
