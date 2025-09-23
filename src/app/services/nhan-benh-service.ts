import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { KhamBenhModel, NhanBenhModel } from '../model/nhan-benh.model';
import { Page } from '../model/common.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NhanBenhService {
  nhanBenhVietTayUrl = 'http://localhost:8080/api/vietTay/nhanBenhs';
  khamBenhUrl = 'http://localhost:8080/api/khamBenhs';
  constructor(private httpClient: HttpClient) {}
  themMoiBenhNhan(nhanBenh: NhanBenhModel):Observable<KhamBenhModel> {
    return this.httpClient.post<KhamBenhModel>(this.nhanBenhVietTayUrl, nhanBenh);
  }

  layDanhSachNhanBenhTheoNgay(
    ngayKham: Date,
    page: number = 0,
    size: number = 20
  ): Observable<Page<KhamBenhModel>> {
    const ngayKhamKhongCoThoiGian =
      this.getLocalISOString(ngayKham).split('T')[0];
    const params = new HttpParams().set('ngay_kham', ngayKhamKhongCoThoiGian).set('page', page).set('size', size);
    return this.httpClient.get<Page<KhamBenhModel>>(this.nhanBenhVietTayUrl, {
      params
    });
  }

  isToday(ngay: Date): boolean {
    const ngayHientai = new Date();
    const ngayTamThoi = new Date(ngay);
    return (
      ngayTamThoi.getFullYear() === ngayHientai.getFullYear() &&
      ngayTamThoi.getMonth() === ngayHientai.getMonth() &&
      ngayTamThoi.getDate() === ngayHientai.getDate()
    );
  }

  isNotToday(ngay: Date) {
    return !this.isToday(ngay);
  }

  public getLocalISOString(date: Date): string {
    let now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString();
  }
}
