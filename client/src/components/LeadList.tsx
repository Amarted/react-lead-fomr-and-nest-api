import { useState, useEffect } from 'react';
import type { LeadDto } from '../types';
import { getLeads } from '../api';

type ListStatus = 'loading' | 'empty' | 'data' | 'error';

export default function LeadList() {
  const [leads, setLeads] = useState<LeadDto[]>([]);
  const [status, setStatus] = useState<ListStatus>('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchLeads = async () => {
      setStatus('loading');
      try {
        const response = await getLeads();
        if (response.success) {
          if (response.data.length === 0) {
            setStatus('empty');
          } else {
            setLeads(response.data);
            setStatus('data');
          }
        } else {
          setErrorMessage(response.errors.map(e => e.message).join('. '));
          setStatus('error');
        }
      } catch {
        setErrorMessage('Ошибка соединения с сервером');
        setStatus('error');
      }
    };

    fetchLeads();
  }, []);

  if (status === 'loading') {
    return (
      <div className="admin-container">
        <h1>Заявки</h1>
        <p className="loading">Загрузка...</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="admin-container">
        <h1>Заявки</h1>
        <div className="server-errors">
          <p className="server-error">{errorMessage}</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
          Попробовать снова
        </button>
      </div>
    );
  }

  if (status === 'empty') {
    return (
      <div className="admin-container">
        <h1>Заявки</h1>
        <p className="empty-state">Пока нет ни одной заявки.</p>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <h1>Заявки ({leads.length})</h1>
      <div className="table-wrapper">
        <table className="leads-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Имя</th>
              <th>Контакт</th>
              <th>Компания</th>
              <th>Комментарий</th>
            </tr>
          </thead>
          <tbody>
            {leads.map(lead => (
              <tr key={lead.id}>
                <td className="cell-id" title={lead.id}>{lead.id.slice(0, 8)}...</td>
                <td>{lead.name}</td>
                <td>{lead.contact}</td>
                <td>{lead.company}</td>
                <td className="cell-comment">{lead.comment || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}