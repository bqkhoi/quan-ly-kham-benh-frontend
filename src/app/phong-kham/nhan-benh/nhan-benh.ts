import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import {
  FormGroup,
  ReactiveFormsModule,
  Validators,
  FormsModule,
  FormBuilder,
} from '@angular/forms';
import { NhanBenhService } from '../../services/nhan-benh-service';
import { KhamBenhModel } from '../../model/nhan-benh.model';

@Component({
  selector: 'app-nhan-benh',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './nhan-benh.html',
  styleUrl: './nhan-benh.css',
})
export class NhanBenh implements OnInit {
  tiepNhan = false;
  searchKey = '';
  isPopupOpen = false; // popup “Thêm mới”
  isVitalsOpen = false; // popup “Chỉ số sinh hiệu”
  form!: FormGroup;
  currentYear = new Date().getFullYear();
  homNay: Date;
  danhSachNhanBenhHomNay: KhamBenhModel[] = [];

  trangHienTai = 0;
  kichThuocMoiTrang = 20;
  tongSoTrang = 1;

  constructor(
    private fb: FormBuilder,
    private nhanBenhService: NhanBenhService
  ) {
    this.homNay = new Date();
    this.form = this.fb.group({
      // Thông tin BN
      benhNhan: this.fb.group({
        dienThoai: ['', Validators.required],
        hoTen: ['', Validators.required],
        gioiTinh: ['NU', Validators.required],
        tuoi: [null],
        namSinh: [null],
        diaChi: [''],
        ngheNghiep: [''],
        danToc: [''],
        nguoiGiamHo: [''],
      }),
      // Nhóm Chỉ số sinh hiệu (dùng chung form)
      sinhHieu: this.fb.group({
        mach: [null],
        nhietDo: [null],
        huyetAp: [''], // ví dụ: "120/80"
        canNang: [null],
        nhipTho: [null],
        chieuCao: [null],
        bmi: [{ value: null, disabled: true }],
        doLocCauThan: [null],
        para: [''],
        tienSu: [''],
        trieuChung: [''],
        ngayDuSinh: [null], // Date
      }),
    });
  }

  ngOnInit(): void {
    this.layDanhSachNhanBenhHomNay();
    const benhNhanGroup = this.form.get('benhNhan') as FormGroup;

    benhNhanGroup.get('tuoi')?.valueChanges.subscribe(tuoi => {
      if (tuoi != null && tuoi > 0) {
        const namSinh = this.currentYear - tuoi;
        benhNhanGroup.get('namSinh')?.setValue(namSinh, { emitEvent: false });
      }
    });

    benhNhanGroup.get('namSinh')?.valueChanges.subscribe(namSinh => {
      if (namSinh != null && namSinh > 1900 && namSinh <= this.currentYear) {
        const tuoi = this.currentYear - namSinh;
        benhNhanGroup.get('tuoi')?.setValue(tuoi, { emitEvent: false });
      }
    });
  }
  openPopup() {
    this.isPopupOpen = true;
  }

  closePopup() {
    this.isPopupOpen = false;
  }

  openVitals() {
    this.isVitalsOpen = true;
  }
  closeVitals() {
    this.isVitalsOpen = false;
  }

  onSubmit() {
    if (this.form.invalid) {
      alert('Vui lòng nhập đầy đủ thông tin');
      return;
    }
    this.nhanBenhService.themMoiBenhNhan(this.form.getRawValue()).subscribe({
      next: (res) => {
        alert('Thêm mới bệnh nhân thành công!');
        console.log(res);
        this.resetForm();
      },
      error: (err) => {
        console.error(err);
        alert('Có lỗi xảy ra. Vui lòng thử lại sau.');
      },
    });
    this.closeVitals();
    this.closePopup();
  }

  resetForm() {
    this.form.reset({
      benhNhan: {
        dienThoai: '',
        hoTen: '',
        gioiTinh: 'NU',
        namSinh: null,
        diaChi: '',
        ngheNghiep: '',
        danToc: '',
        nguoiGiamHo: '',
      },
      sinhHieu: {
        mach: null,
        nhietDo: null,
        huyetAp: '',
        canNang: null,
        nhipTho: null,
        chieuCao: null,
        bmi: { value: null, disabled: true },
        doLocCauThan: null,
        para: '',
        tienSu: '',
        trieuChung: '',
        ngayDuSinh: null,
      },
    });
  }

  onSearch() {
    console.log(this.searchKey);
  }

  autoCalcBMI() {
    const sg = this.form.get('sinhHieu')!;
    const w = Number(sg.get('canNang')?.value || 0); // kg
    const hCm = Number(sg.get('chieuCao')?.value || 0); // cm
    if (w > 0 && hCm > 0) {
      const h = hCm / 100;
      const bmi = +(w / (h * h)).toFixed(1);
      sg.get('bmi')?.setValue(bmi, { emitEvent: false });
    }
  }

  layDanhSachNhanBenhHomNay() {
    this.nhanBenhService
      .layDanhSachNhanBenhTheoNgay(this.homNay, this.trangHienTai, this.kichThuocMoiTrang)
      .subscribe((danhSachNhanBenhHomNay) => {
        console.log(danhSachNhanBenhHomNay);
        this.danhSachNhanBenhHomNay = danhSachNhanBenhHomNay.content;
        this.tongSoTrang = danhSachNhanBenhHomNay.totalPages;
      });
  }
}
