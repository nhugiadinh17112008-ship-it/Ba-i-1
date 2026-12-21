export const HERO_IMAGE = '/src/assets/images/hero_informatics_lesson_1797827799759.jpg';
export const DEVICES_IMAGE = '/src/assets/images/digital_vs_analog_devices_1797827799897.jpg';

export interface StorageUnitRow {
  name: string;
  symbol: string;
  english: string;
  relative: string;
  inBytes: string;
  note: string;
}

export const STORAGE_TABLE_ROWS: StorageUnitRow[] = [
  {
    name: 'bit',
    symbol: 'bit',
    english: 'Binary digit',
    relative: 'Đơn vị nhỏ nhất',
    inBytes: '1/8 B',
    note: 'Nhận một trong hai giá trị 0 hoặc 1',
  },
  {
    name: 'Byte',
    symbol: 'B',
    english: 'Byte',
    relative: '8 bit',
    inBytes: '1 B',
    note: 'Biểu diễn khoảng 1 kí tự ASCII',
  },
  {
    name: 'Kilobyte',
    symbol: 'KB',
    english: 'Kilobyte',
    relative: '1 024 B',
    inBytes: '2¹⁰ B',
    note: 'Khoảng 1 trang văn bản ngắn',
  },
  {
    name: 'Megabyte',
    symbol: 'MB',
    english: 'Megabyte',
    relative: '1 024 KB',
    inBytes: '2²⁰ B',
    note: 'Khoảng 1 ảnh chất lượng cao hoặc bản nhạc',
  },
  {
    name: 'Gigabyte',
    symbol: 'GB',
    english: 'Gigabyte',
    relative: '1 024 MB',
    inBytes: '2³⁰ B',
    note: 'Dung lượng bộ phim HD hoặc RAM cơ bản',
  },
  {
    name: 'Terabyte',
    symbol: 'TB',
    english: 'Terabyte',
    relative: '1 024 GB',
    inBytes: '2⁴⁰ B',
    note: 'Ổ cứng máy tính cá nhân hiện đại',
  },
  {
    name: 'Petabyte',
    symbol: 'PB',
    english: 'Petabyte',
    relative: '1 024 TB',
    inBytes: '2⁵⁰ B',
    note: 'Trung tâm dữ liệu doanh nghiệp lớn',
  },
  {
    name: 'Exabyte',
    symbol: 'EB',
    english: 'Exabyte',
    relative: '1 024 PB',
    inBytes: '2⁶⁰ B',
    note: 'Lưu lượng Internet toàn cầu theo tháng',
  },
  {
    name: 'Zettabyte',
    symbol: 'ZB',
    english: 'Zettabyte',
    relative: '1 024 EB',
    inBytes: '2⁷⁰ B',
    note: 'Kho dữ liệu toàn cầu hàng năm',
  },
  {
    name: 'Yottabyte',
    symbol: 'YB',
    english: 'Yottabyte',
    relative: '1 024 ZB',
    inBytes: '2⁸⁰ B',
    note: 'Quy mô dữ liệu siêu lớn',
  },
];

export type ConverterUnitKey = 'bit' | 'B' | 'KB' | 'MB' | 'GB' | 'TB';

export interface ConverterUnitMeta {
  key: ConverterUnitKey;
  label: string;
  shortLabel: string;
  factorToBit: number;
  stepIndex: number; // 0 = bit, 1 = B, 2 = KB, 3 = MB, 4 = GB, 5 = TB
}

export const CONVERTER_UNITS: ConverterUnitMeta[] = [
  { key: 'bit', label: 'bit (Binary digit)', shortLabel: 'bit', factorToBit: 1, stepIndex: 0 },
  { key: 'B', label: 'Byte (B)', shortLabel: 'B', factorToBit: 8, stepIndex: 1 },
  { key: 'KB', label: 'Kilobyte (KB)', shortLabel: 'KB', factorToBit: 8 * 1024, stepIndex: 2 },
  { key: 'MB', label: 'Megabyte (MB)', shortLabel: 'MB', factorToBit: 8 * 1024 ** 2, stepIndex: 3 },
  { key: 'GB', label: 'Gigabyte (GB)', shortLabel: 'GB', factorToBit: 8 * 1024 ** 3, stepIndex: 4 },
  { key: 'TB', label: 'Terabyte (TB)', shortLabel: 'TB', factorToBit: 8 * 1024 ** 4, stepIndex: 5 },
];

export interface StudentOpinion {
  name: string;
  role: string;
  opinion: string;
  dataType: string;
  explanation: string;
}

export const STUDENT_OPINIONS: StudentOpinion[] = [
  {
    name: 'An',
    role: 'Ý kiến 1',
    opinion: 'Bài ghi của em trong vở.',
    dataType: 'Dữ liệu dạng chữ viết trên giấy (vật mang tin truyền thống).',
    explanation: 'Cùng một nội dung bài học nhưng được lưu trữ bằng chữ viết tay, có thể thiếu hoặc tóm tắt theo cách hiểu cá nhân.',
  },
  {
    name: 'Minh',
    role: 'Ý kiến 2',
    opinion: 'Tệp văn bản (Word) bài giảng của cô giáo.',
    dataType: 'Dữ liệu văn bản số hóa trong máy tính.',
    explanation: 'Lưu trữ đầy đủ cấu trúc đề mục, bảng biểu, hình minh họa dưới dạng dãy bit và dễ dàng chỉnh sửa, chia sẻ.',
  },
  {
    name: 'Khoa',
    role: 'Ý kiến 3',
    opinion: 'Video quay lại toàn bộ tiết giảng của cô.',
    dataType: 'Dữ liệu đa phương tiện (hình ảnh + âm thanh số).',
    explanation: 'Ghi lại cả lời giảng, cử chỉ và phần trình chiếu bảng, giúp giữ lại thông tin sinh động nhất về tiết học.',
  },
];

export interface DeviceClassifyItem {
  id: string;
  name: string;
  description: string;
  category: 'digital' | 'analog';
  reason: string;
}

export const DEVICE_CLASSIFY_ITEMS: DeviceClassifyItem[] = [
  {
    id: 'memory-card',
    name: 'Thẻ nhớ (SD / microSD)',
    description: 'Lưu ảnh, video, tài liệu trong điện thoại và máy ảnh',
    category: 'digital',
    reason: 'Lưu trữ dữ liệu trực tiếp dưới dạng dãy bit (0 và 1) trên chip nhớ bán dẫn.',
  },
  {
    id: 'wifi-router',
    name: 'Bộ thu phát Wi-Fi',
    description: 'Kết nối và truyền dữ liệu Internet không dây',
    category: 'digital',
    reason: 'Xử lí và truyền tải các gói tin số hóa với tốc độ cao qua sóng vô tuyến.',
  },
  {
    id: 'laptop',
    name: 'Máy tính xách tay',
    description: 'Soạn thảo, tính toán, lập trình, kết nối mạng',
    category: 'digital',
    reason: 'Thiết bị số đa năng thực hiện trọn vẹn 3 quá trình: lưu trữ, xử lí và truyền dữ liệu số.',
  },
  {
    id: 'mech-watch',
    name: 'Đồng hồ cơ',
    description: 'Hiển thị giờ bằng kim quay, bánh răng và dây cót',
    category: 'analog',
    reason: 'Hoạt động nhờ cơ chế truyền động cơ học liên tục, không sử dụng dữ liệu số (bit).',
  },
  {
    id: 'vinyl',
    name: 'Đĩa hát (đĩa than)',
    description: 'Ghi âm thanh qua các rãnh vật lí trên mặt đĩa',
    category: 'analog',
    reason: 'Biểu diễn âm thanh bằng biên độ dao động liên tục của rãnh đĩa (tín hiệu tương tự / analog), không dùng dãy bit.',
  },
];

export interface GradeRow {
  subject: string;
  tx1: number;
  tx2: number;
  midTerm: number;
  finalTerm: number;
}

export const SAMPLE_GRADES: GradeRow[] = [
  { subject: 'Toán', tx1: 8.5, tx2: 9.0, midTerm: 8.5, finalTerm: 9.0 },
  { subject: 'Ngữ văn', tx1: 7.5, tx2: 8.0, midTerm: 7.5, finalTerm: 8.0 },
  { subject: 'Tiếng Anh', tx1: 8.0, tx2: 8.5, midTerm: 9.0, finalTerm: 8.5 },
  { subject: 'Tin học', tx1: 9.5, tx2: 10.0, midTerm: 9.5, finalTerm: 9.5 },
  { subject: 'Vật lí', tx1: 7.0, tx2: 7.5, midTerm: 7.0, finalTerm: 7.5 },
  { subject: 'Hóa học', tx1: 8.0, tx2: 7.5, midTerm: 8.0, finalTerm: 8.5 },
];

export interface PhotoFileRow {
  name: string;
  type: string;
  sizeKB: number;
}

export const PHOTO_LIST: PhotoFileRow[] = [
  { name: 'DSC0005', type: 'JPEG Image', sizeKB: 10144 },
  { name: 'DSC00113', type: 'JPEG Image', sizeKB: 9888 },
  { name: 'DSC00112', type: 'JPEG Image', sizeKB: 10016 },
  { name: 'DSC00124', type: 'JPEG Image', sizeKB: 9440 },
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: { key: string; text: string }[];
  correctKey: string;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Định nghĩa nào về Byte là đúng?',
    options: [
      { key: 'A', text: 'Là một chữ số nhị phân (0 hoặc 1).' },
      { key: 'B', text: 'Là đơn vị dữ liệu 8 bit.' },
      { key: 'C', text: 'Là đơn vị dữ liệu 10 bit.' },
      { key: 'D', text: 'Là một dãy 1024 bit liên tiếp.' },
    ],
    correctKey: 'B',
    explanation: 'Trong Tin học, 1 bit là đơn vị dữ liệu nhỏ nhất (0 hoặc 1), còn 1 Byte bằng đúng 8 bit.',
  },
  {
    id: 2,
    question: 'Đổi 3 MB ra KB ta được kết quả nào sau đây?',
    options: [
      { key: 'A', text: '3 000 KB' },
      { key: 'B', text: '3 024 KB' },
      { key: 'C', text: '3 072 KB' },
      { key: 'D', text: '3 240 KB' },
    ],
    correctKey: 'C',
    explanation: 'Vì 1 MB = 1 024 KB nên 3 MB = 3 × 1 024 = 3 072 KB.',
  },
  {
    id: 3,
    question:
      'Một thư viện có 2 000 cuốn sách, mỗi cuốn sách sau khi số hóa chiếm trung bình 50 MB. Cần khoảng bao nhiêu GB để lưu trữ và có chứa vừa thẻ nhớ 256 GB không?',
    options: [
      { key: 'A', text: 'Khoảng 97,66 GB — có thể chứa trong thẻ nhớ 256 GB.' },
      { key: 'B', text: 'Khoảng 100 GB — không chứa vừa thẻ nhớ 256 GB.' },
      { key: 'C', text: 'Khoảng 297,66 GB — không chứa vừa thẻ nhớ 256 GB.' },
      { key: 'D', text: 'Khoảng 51,20 GB — có thể chứa trong thẻ nhớ 256 GB.' },
    ],
    correctKey: 'A',
    explanation:
      'Tổng dung lượng = 2 000 × 50 MB = 100 000 MB. Quy đổi sang GB: 100 000 ÷ 1 024 ≈ 97,66 GB. Vì 97,66 GB < 256 GB nên hoàn toàn chứa vừa thẻ nhớ 256 GB.',
  },
];

export interface ActivityChecklistItem {
  id: string;
  label: string;
  duration: number;
  period: 1 | 2;
}

export const ACTIVITY_LIST: ActivityChecklistItem[] = [
  { id: 'act-1', label: 'Hoạt động 1: Khởi động', duration: 5, period: 1 },
  { id: 'act-2-1', label: 'HĐ 2.1: Thông tin và dữ liệu', duration: 20, period: 1 },
  { id: 'act-2-2', label: 'HĐ 2.2: Đơn vị lưu trữ dữ liệu', duration: 20, period: 1 },
  { id: 'act-2-3', label: 'HĐ 2.3: Thiết bị số', duration: 20, period: 2 },
  { id: 'act-3', label: 'Hoạt động 3: Luyện tập', duration: 15, period: 2 },
  { id: 'act-4', label: 'Hoạt động 4: Vận dụng', duration: 10, period: 2 },
];
