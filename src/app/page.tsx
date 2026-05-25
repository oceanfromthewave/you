'use client';

import { useState, useMemo } from 'react';
import { Client, ClientFormData } from '@/types/client';
import { mockClients } from '@/data/mockClients';
import ClientModal from '@/components/ClientModal';
import DeleteConfirmModal from '@/components/DeleteConfirmModal';

export default function Home() {
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Client | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Client | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return clients;
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.item.toLowerCase().includes(q) ||
        c.manager.toLowerCase().includes(q) ||
        c.bizNumber.includes(q)
    );
  }, [clients, search]);

  const handleAdd = () => {
    setEditTarget(null);
    setModalOpen(true);
  };

  const handleEdit = (client: Client) => {
    setEditTarget(client);
    setModalOpen(true);
  };

  const handleSave = (data: ClientFormData) => {
    if (editTarget) {
      setClients((prev) =>
        prev.map((c) => (c.id === editTarget.id ? { ...editTarget, ...data } : c))
      );
    } else {
      const newClient: Client = {
        ...data,
        id: Date.now().toString(),
        createdAt: new Date().toISOString().split('T')[0],
      };
      setClients((prev) => [newClient, ...prev]);
    }
    setModalOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    setClients((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4">
        <h1 className="text-xl font-bold text-gray-900">거래처 관리</h1>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <input
            type="text"
            placeholder="거래처명, 품목, 영업자, 사업자번호 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAdd}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 whitespace-nowrap"
          >
            + 거래처 추가
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b text-gray-600">
                  <th className="text-left px-4 py-3 font-medium">거래처명</th>
                  <th className="text-left px-4 py-3 font-medium">사업자등록번호</th>
                  <th className="text-left px-4 py-3 font-medium">품목</th>
                  <th className="text-left px-4 py-3 font-medium">영업자</th>
                  <th className="text-left px-4 py-3 font-medium">상차지 주소</th>
                  <th className="text-left px-4 py-3 font-medium">월평균 용차</th>
                  <th className="text-left px-4 py-3 font-medium">비고</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-12 text-gray-400">
                      {search ? '검색 결과가 없습니다.' : '등록된 거래처가 없습니다.'}
                    </td>
                  </tr>
                ) : (
                  filtered.map((client) => (
                    <tr key={client.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-900">{client.name}</td>
                      <td className="px-4 py-3 text-gray-600">{client.bizNumber || '—'}</td>
                      <td className="px-4 py-3 text-gray-600">{client.item || '—'}</td>
                      <td className="px-4 py-3 text-gray-600">{client.manager || '—'}</td>
                      <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{client.loadingAddress || '—'}</td>
                      <td className="px-4 py-3 text-gray-600">{client.monthlyUsage || '—'}</td>
                      <td className="px-4 py-3 text-gray-500 max-w-xs truncate">{client.note || '—'}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 justify-end">
                          <button
                            onClick={() => handleEdit(client)}
                            className="px-3 py-1 text-xs rounded-md border border-gray-300 hover:bg-gray-100"
                          >
                            수정
                          </button>
                          <button
                            onClick={() => setDeleteTarget(client)}
                            className="px-3 py-1 text-xs rounded-md border border-red-200 text-red-600 hover:bg-red-50"
                          >
                            삭제
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-3 border-t text-xs text-gray-400">
            전체 {clients.length}개 / 표시 {filtered.length}개
          </div>
        </div>
      </div>

      <ClientModal
        open={modalOpen}
        client={editTarget}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
      <DeleteConfirmModal
        open={!!deleteTarget}
        name={deleteTarget?.name ?? ''}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />
    </main>
  );
}
