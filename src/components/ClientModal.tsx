'use client';

import { useEffect, useState } from 'react';
import { Client, ClientFormData } from '@/types/client';

interface Props {
  open: boolean;
  client?: Client | null;
  onClose: () => void;
  onSave: (data: ClientFormData) => void;
}

const EMPTY_FORM: ClientFormData = {
  name: '',
  bizNumber: '',
  item: '',
  manager: '',
  loadingAddress: '',
  monthlyUsage: '',
  note: '',
};

export default function ClientModal({ open, client, onClose, onSave }: Props) {
  const [form, setForm] = useState<ClientFormData>(EMPTY_FORM);

  useEffect(() => {
    if (client) {
      const { id, createdAt, ...rest } = client;
      setForm(rest);
    } else {
      setForm(EMPTY_FORM);
    }
  }, [client, open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
  };

  const field = (label: string, key: keyof ClientFormData, required = false) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={form[key]}
        required={required}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
      />
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">{client ? '거래처 수정' : '거래처 추가'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">
          {field('거래처명', 'name', true)}
          {field('사업자등록번호', 'bizNumber')}
          {field('품목', 'item')}
          {field('영업자', 'manager')}
          {field('상차지 주소', 'loadingAddress')}
          {field('월평균 용차 사용량', 'monthlyUsage')}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">비고</label>
            <textarea
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={2}
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-md border border-gray-300 hover:bg-gray-50"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700"
            >
              저장
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
