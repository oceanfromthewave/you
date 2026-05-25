export interface Client {
  id: string;
  name: string;           // 거래처명
  bizNumber: string;      // 사업자등록번호
  item: string;           // 품목
  manager: string;        // 영업자
  loadingAddress: string; // 상차지 주소
  monthlyUsage: string;   // 월평균 용차 사용량
  note: string;           // 비고
  createdAt: string;
}

export type ClientFormData = Omit<Client, 'id' | 'createdAt'>;
