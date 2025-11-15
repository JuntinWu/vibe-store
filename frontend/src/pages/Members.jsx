import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';
import './Members.css';

const Members = () => {
  const [members, setMembers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchMembers();
  }, [page]);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/members?page=${page}&limit=10`);
      setMembers(response.data.members);
      setTotalPages(response.data.pagination.totalPages);
    } catch (error) {
      console.error('Failed to fetch members:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchMembers();
      return;
    }

    try {
      setLoading(true);
      const response = await api.get(`/members/search?q=${searchQuery}`);
      setMembers(response.data.members);
      setPage(1);
      setTotalPages(1);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('確定要刪除此會員嗎？')) {
      return;
    }

    try {
      await api.delete(`/members/${id}`);
      fetchMembers();
    } catch (error) {
      console.error('Delete failed:', error);
      alert('刪除失敗');
    }
  };

  return (
    <div className="members-container">
      <header className="members-header">
        <h1>會員管理系統</h1>
        <div className="header-right">
          <span>歡迎，{user?.username}</span>
          <button onClick={logout} className="btn-logout">登出</button>
        </div>
      </header>

      <div className="members-content">
        <div className="toolbar">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="搜尋會員（姓名、電話、Email）"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">搜尋</button>
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  fetchMembers();
                }}
                className="btn-clear"
              >
                清除
              </button>
            )}
          </form>

          <button
            onClick={() => navigate('/members/new')}
            className="btn-primary"
          >
            + 新增會員
          </button>
        </div>

        {loading ? (
          <div className="loading">載入中...</div>
        ) : (
          <>
            <table className="members-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>姓名</th>
                  <th>電話</th>
                  <th>Email</th>
                  <th>生日</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {members.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center' }}>
                      暫無會員資料
                    </td>
                  </tr>
                ) : (
                  members.map((member) => (
                    <tr key={member.id}>
                      <td>{member.id}</td>
                      <td>{member.name}</td>
                      <td>{member.phone}</td>
                      <td>{member.email}</td>
                      <td>
                        {member.birthday
                          ? new Date(member.birthday).toLocaleDateString()
                          : '-'}
                      </td>
                      <td className="actions">
                        <button
                          onClick={() => navigate(`/members/edit/${member.id}`)}
                          className="btn-edit"
                        >
                          編輯
                        </button>
                        <button
                          onClick={() => handleDelete(member.id)}
                          className="btn-delete"
                        >
                          刪除
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  上一頁
                </button>
                <span>第 {page} 頁 / 共 {totalPages} 頁</span>
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  下一頁
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Members;
