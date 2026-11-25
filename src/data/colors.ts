// CSS 색상 이름 (CSS Color Module Level 4의 named colors 148개, grey 철자 7개는 alias로 표시)
// 값 출처: csso의 색상 이름 표. scratch 스크립트로 생성한 뒤 손으로 고치지 않음

export interface NamedColor {
  name: string;
  hex: string;
  /** 한국어로 흔히 부르는 이름 (뜻이 분명한 색만) */
  ko?: string;
  /** 같은 색의 다른 철자 (gray ↔ grey) */
  alias?: string;
}

export interface ColorGroup {
  id: string;
  ko: string;
  en: string;
  ja: string;
  colors: NamedColor[];
}

export const COLOR_GROUPS: ColorGroup[] = [
  {
    id: "red",
    ko: "빨강 계열",
    en: "Red",
    ja: "赤系",
    colors: [
      { name: "lightsalmon", hex: "#FFA07A" },
      { name: "salmon", hex: "#FA8072", ko: "연어색" },
      { name: "darksalmon", hex: "#E9967A" },
      { name: "lightcoral", hex: "#F08080" },
      { name: "indianred", hex: "#CD5C5C" },
      { name: "crimson", hex: "#DC143C", ko: "진홍" },
      { name: "red", hex: "#FF0000", ko: "빨강" },
      { name: "firebrick", hex: "#B22222" },
      { name: "darkred", hex: "#8B0000", ko: "검붉은색" }
    ]
  },
  {
    id: "pink",
    ko: "분홍 계열",
    en: "Pink",
    ja: "ピンク系",
    colors: [
      { name: "pink", hex: "#FFC0CB", ko: "분홍" },
      { name: "lightpink", hex: "#FFB6C1" },
      { name: "hotpink", hex: "#FF69B4", ko: "진분홍" },
      { name: "deeppink", hex: "#FF1493" },
      { name: "palevioletred", hex: "#DB7093" },
      { name: "mediumvioletred", hex: "#C71585" }
    ]
  },
  {
    id: "orange",
    ko: "주황 계열",
    en: "Orange",
    ja: "オレンジ系",
    colors: [
      { name: "orange", hex: "#FFA500", ko: "주황" },
      { name: "darkorange", hex: "#FF8C00" },
      { name: "coral", hex: "#FF7F50", ko: "산호색" },
      { name: "tomato", hex: "#FF6347", ko: "토마토색" },
      { name: "orangered", hex: "#FF4500" }
    ]
  },
  {
    id: "yellow",
    ko: "노랑 계열",
    en: "Yellow",
    ja: "黄色系",
    colors: [
      { name: "gold", hex: "#FFD700", ko: "금색" },
      { name: "yellow", hex: "#FFFF00", ko: "노랑" },
      { name: "lightyellow", hex: "#FFFFE0", ko: "연노랑" },
      { name: "lemonchiffon", hex: "#FFFACD" },
      { name: "lightgoldenrodyellow", hex: "#FAFAD2" },
      { name: "papayawhip", hex: "#FFEFD5" },
      { name: "moccasin", hex: "#FFE4B5" },
      { name: "peachpuff", hex: "#FFDAB9", ko: "살구색" },
      { name: "palegoldenrod", hex: "#EEE8AA" },
      { name: "khaki", hex: "#F0E68C", ko: "카키" },
      { name: "darkkhaki", hex: "#BDB76B" }
    ]
  },
  {
    id: "green",
    ko: "초록 계열",
    en: "Green",
    ja: "緑系",
    colors: [
      { name: "greenyellow", hex: "#ADFF2F" },
      { name: "chartreuse", hex: "#7FFF00" },
      { name: "lawngreen", hex: "#7CFC00" },
      { name: "lime", hex: "#00FF00", ko: "라임" },
      { name: "limegreen", hex: "#32CD32" },
      { name: "palegreen", hex: "#98FB98" },
      { name: "lightgreen", hex: "#90EE90" },
      { name: "mediumspringgreen", hex: "#00FA9A" },
      { name: "springgreen", hex: "#00FF7F" },
      { name: "mediumseagreen", hex: "#3CB371" },
      { name: "seagreen", hex: "#2E8B57" },
      { name: "forestgreen", hex: "#228B22" },
      { name: "green", hex: "#008000", ko: "초록" },
      { name: "darkgreen", hex: "#006400", ko: "진초록" },
      { name: "yellowgreen", hex: "#9ACD32", ko: "연두" },
      { name: "olivedrab", hex: "#6B8E23", ko: "국방색" },
      { name: "darkolivegreen", hex: "#556B2F" },
      { name: "mediumaquamarine", hex: "#66CDAA" },
      { name: "darkseagreen", hex: "#8FBC8F" },
      { name: "lightseagreen", hex: "#20B2AA" },
      { name: "darkcyan", hex: "#008B8B" },
      { name: "teal", hex: "#008080", ko: "청록" }
    ]
  },
  {
    id: "cyan",
    ko: "청록 계열",
    en: "Cyan",
    ja: "青緑系",
    colors: [
      { name: "aqua", hex: "#00FFFF", ko: "아쿠아" },
      { name: "cyan", hex: "#00FFFF", ko: "시안" },
      { name: "lightcyan", hex: "#E0FFFF" },
      { name: "paleturquoise", hex: "#AFEEEE" },
      { name: "aquamarine", hex: "#7FFFD4", ko: "민트" },
      { name: "turquoise", hex: "#40E0D0", ko: "터키석색" },
      { name: "mediumturquoise", hex: "#48D1CC" },
      { name: "darkturquoise", hex: "#00CED1" }
    ]
  },
  {
    id: "blue",
    ko: "파랑 계열",
    en: "Blue",
    ja: "青系",
    colors: [
      { name: "cadetblue", hex: "#5F9EA0" },
      { name: "steelblue", hex: "#4682B4" },
      { name: "lightsteelblue", hex: "#B0C4DE" },
      { name: "lightblue", hex: "#ADD8E6" },
      { name: "powderblue", hex: "#B0E0E6" },
      { name: "lightskyblue", hex: "#87CEFA" },
      { name: "skyblue", hex: "#87CEEB", ko: "하늘색" },
      { name: "cornflowerblue", hex: "#6495ED" },
      { name: "deepskyblue", hex: "#00BFFF" },
      { name: "dodgerblue", hex: "#1E90FF" },
      { name: "royalblue", hex: "#4169E1", ko: "로열 블루" },
      { name: "blue", hex: "#0000FF", ko: "파랑" },
      { name: "mediumblue", hex: "#0000CD" },
      { name: "darkblue", hex: "#00008B" },
      { name: "navy", hex: "#000080", ko: "남색" },
      { name: "midnightblue", hex: "#191970" }
    ]
  },
  {
    id: "purple",
    ko: "보라 계열",
    en: "Purple",
    ja: "紫系",
    colors: [
      { name: "lavender", hex: "#E6E6FA", ko: "라벤더" },
      { name: "thistle", hex: "#D8BFD8" },
      { name: "plum", hex: "#DDA0DD" },
      { name: "orchid", hex: "#DA70D6" },
      { name: "violet", hex: "#EE82EE", ko: "바이올렛" },
      { name: "fuchsia", hex: "#FF00FF", ko: "푸크시아" },
      { name: "magenta", hex: "#FF00FF", ko: "마젠타" },
      { name: "mediumorchid", hex: "#BA55D3" },
      { name: "darkorchid", hex: "#9932CC" },
      { name: "darkviolet", hex: "#9400D3" },
      { name: "blueviolet", hex: "#8A2BE2" },
      { name: "darkmagenta", hex: "#8B008B" },
      { name: "purple", hex: "#800080", ko: "보라" },
      { name: "mediumpurple", hex: "#9370DB" },
      { name: "mediumslateblue", hex: "#7B68EE" },
      { name: "slateblue", hex: "#6A5ACD" },
      { name: "darkslateblue", hex: "#483D8B" },
      { name: "rebeccapurple", hex: "#663399" },
      { name: "indigo", hex: "#4B0082", ko: "쪽빛(인디고)" }
    ]
  },
  {
    id: "brown",
    ko: "갈색 계열",
    en: "Brown",
    ja: "茶色系",
    colors: [
      { name: "cornsilk", hex: "#FFF8DC" },
      { name: "blanchedalmond", hex: "#FFEBCD" },
      { name: "bisque", hex: "#FFE4C4" },
      { name: "navajowhite", hex: "#FFDEAD" },
      { name: "wheat", hex: "#F5DEB3" },
      { name: "burlywood", hex: "#DEB887" },
      { name: "tan", hex: "#D2B48C", ko: "황갈색" },
      { name: "rosybrown", hex: "#BC8F8F" },
      { name: "sandybrown", hex: "#F4A460" },
      { name: "goldenrod", hex: "#DAA520" },
      { name: "darkgoldenrod", hex: "#B8860B" },
      { name: "peru", hex: "#CD853F" },
      { name: "chocolate", hex: "#D2691E", ko: "초콜릿색" },
      { name: "olive", hex: "#808000", ko: "올리브" },
      { name: "saddlebrown", hex: "#8B4513" },
      { name: "sienna", hex: "#A0522D" },
      { name: "brown", hex: "#A52A2A", ko: "갈색" },
      { name: "maroon", hex: "#800000", ko: "밤색" }
    ]
  },
  {
    id: "white",
    ko: "흰색 계열",
    en: "White",
    ja: "白系",
    colors: [
      { name: "white", hex: "#FFFFFF", ko: "흰색" },
      { name: "snow", hex: "#FFFAFA", ko: "눈색" },
      { name: "honeydew", hex: "#F0FFF0" },
      { name: "mintcream", hex: "#F5FFFA" },
      { name: "azure", hex: "#F0FFFF" },
      { name: "aliceblue", hex: "#F0F8FF" },
      { name: "ghostwhite", hex: "#F8F8FF" },
      { name: "whitesmoke", hex: "#F5F5F5" },
      { name: "seashell", hex: "#FFF5EE" },
      { name: "beige", hex: "#F5F5DC", ko: "베이지" },
      { name: "oldlace", hex: "#FDF5E6" },
      { name: "floralwhite", hex: "#FFFAF0" },
      { name: "ivory", hex: "#FFFFF0", ko: "아이보리" },
      { name: "antiquewhite", hex: "#FAEBD7" },
      { name: "linen", hex: "#FAF0E6" },
      { name: "lavenderblush", hex: "#FFF0F5" },
      { name: "mistyrose", hex: "#FFE4E1" }
    ]
  },
  {
    id: "gray",
    ko: "회색·검정 계열",
    en: "Gray and black",
    ja: "グレー・黒系",
    colors: [
      { name: "gainsboro", hex: "#DCDCDC" },
      { name: "lightgray", hex: "#D3D3D3", ko: "밝은 회색", alias: "lightgrey" },
      { name: "silver", hex: "#C0C0C0", ko: "은색" },
      { name: "darkgray", hex: "#A9A9A9", ko: "어두운 회색", alias: "darkgrey" },
      { name: "dimgray", hex: "#696969", alias: "dimgrey" },
      { name: "gray", hex: "#808080", ko: "회색", alias: "grey" },
      { name: "lightslategray", hex: "#778899", alias: "lightslategrey" },
      { name: "slategray", hex: "#708090", alias: "slategrey" },
      { name: "darkslategray", hex: "#2F4F4F", alias: "darkslategrey" },
      { name: "black", hex: "#000000", ko: "검정" }
    ]
  }
];

export const COLOR_COUNT = COLOR_GROUPS.reduce((n, g) => n + g.colors.length + g.colors.filter((c) => c.alias).length, 0);
