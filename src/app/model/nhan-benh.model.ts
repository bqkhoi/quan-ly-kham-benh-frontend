export type GioiTinh = 'NAM' | 'NU';

export interface ChanDoanModel {
  id?: number;
  maICD?: string;
  tenChanDoan?: string;
  ghiChu?: string;
}

export interface ChiSoSinhHieuModel {
  mach: number | null;
  nhietDo: number | null;
  huyetAp: string;              // "120/80"
  canNang: number | null;
  nhipTho: number | null;
  chieuCao: number | null;
  bmi: number | null;           // chỉ lưu số thôi, không cần {value, disabled}
  doLocCauThan: number | null;
  para: string;
  tienSu: string;
  trieuChung: string;
  ngayDuSinh: string | null;    // ISO string yyyy-MM-dd, hoặc Date
}

export interface BenhNhanModel {
  id: number;
  dienThoai: string;
  hoTen: string;
  gioiTinh: 'NAM' | 'NU';
  namSinh: number | null;
  tuoi:number | null;
  diaChi: string;
  ngheNghiep: string;
  danToc: string;
  nguoiGiamHo: string;
}

export interface NhanBenhModel {
  benhNhan: BenhNhanModel;
  sinhHieu: ChiSoSinhHieuModel;
}

export interface KhamBenhModel {
  id: number;
  benhNhan: BenhNhanModel;
  loai:string;
  soThuTu: number;
  sinhHieu?: ChiSoSinhHieuModel;
  xuTri: string | null;
  ngayKham: string;
  tiepNhan: boolean
  chanDoans: ChanDoanModel[];
}