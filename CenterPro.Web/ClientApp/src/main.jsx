import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const dateValue = (date) => [
  date.getFullYear(),
  String(date.getMonth() + 1).padStart(2, '0'),
  String(date.getDate()).padStart(2, '0')
].join('-');

const startOfWeek = () => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return date;
};

const formatDate = (value, options) =>
  new Intl.DateTimeFormat('vi-VN', options).format(new Date(value));

async function getJson(url, signal) {
  const response = await fetch(url, {
    credentials: 'same-origin',
    headers: { Accept: 'application/json' },
    signal
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error('Phiên đăng nhập hết hạn hoặc tài khoản không có quyền xem dữ liệu. Vui lòng đăng nhập lại.');
  }
  if (!response.ok) {
    throw new Error('Không tải được dữ liệu từ CenterPro. Vui lòng thử lại.');
  }
  return response.json();
}

function ScheduleBoard({ classesApi, schedulesApi }) {
  const [classes, setClasses] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [classId, setClassId] = useState('');
  const [search, setSearch] = useState('');
  const [from, setFrom] = useState(dateValue(startOfWeek()));
  const [to, setTo] = useState(() => {
    const date = startOfWeek();
    date.setDate(date.getDate() + 6);
    return dateValue(date);
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      setLoading(true);
      setError('');
      try {
        const [classData, scheduleData] = await Promise.all([
          getJson(classesApi, controller.signal),
          getJson(schedulesApi, controller.signal)
        ]);
        setClasses(classData);
        setSchedules(scheduleData);
      } catch (loadError) {
        if (!controller.signal.aborted) {
          setError(loadError.message || 'Đã xảy ra lỗi khi tải dữ liệu.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadData();
    return () => controller.abort();
  }, [classesApi, schedulesApi, refreshKey]);

  const visibleSchedules = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('vi');
    return schedules.filter((schedule) => {
      const day = String(schedule.thoiGianBatDau).slice(0, 10);
      const searchable = [
        schedule.tenLopHoc,
        schedule.tenGiangVien,
        schedule.tenPhongHoc
      ].join(' ').toLocaleLowerCase('vi');

      return (!classId || String(schedule.maLopHoc) === classId)
        && (!from || day >= from)
        && (!to || day <= to)
        && (!query || searchable.includes(query));
    });
  }, [schedules, classId, from, to, search]);

  const invalidRange = Boolean(from && to && from > to);
  const lecturerCount = new Set(visibleSchedules.map((item) => item.maGiangVien)).size;
  const roomCount = new Set(visibleSchedules.map((item) => item.maPhongHoc)).size;

  return (
    <section className="cp-react" aria-busy={loading}>
      <div className="cp-heading">
        <div>
          <p className="cp-eyebrow">TÍCH HỢP DỮ LIỆU CENTERPRO</p>
          <h2>Lớp học và lịch giảng dạy</h2>
          <p>Lớp học và lịch được tải trực tiếp từ API của hệ thống.</p>
        </div>
        <button
          type="button"
          className="cp-refresh"
          onClick={() => setRefreshKey((key) => key + 1)}
          disabled={loading}
        >
          {loading ? 'Đang tải…' : 'Làm mới dữ liệu'}
        </button>
      </div>

      <div className="cp-stats" aria-label="Thống kê theo bộ lọc">
        <article><span>Tổng số lớp</span><strong>{classes.length}</strong></article>
        <article><span>Buổi học phù hợp</span><strong>{visibleSchedules.length}</strong></article>
        <article><span>Giảng viên</span><strong>{lecturerCount}</strong></article>
        <article><span>Phòng học</span><strong>{roomCount}</strong></article>
      </div>

      <div className="cp-toolbar">
        <label>
          Tìm lớp, giảng viên hoặc phòng
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Nhập từ khóa"
          />
        </label>
        <label>
          Lớp học
          <select value={classId} onChange={(event) => setClassId(event.target.value)}>
            <option value="">Tất cả lớp</option>
            {classes.map((item) => (
              <option key={item.maLopHoc} value={item.maLopHoc}>{item.tenLopHoc}</option>
            ))}
          </select>
        </label>
        <label>
          Từ ngày
          <input type="date" value={from} onChange={(event) => setFrom(event.target.value)} />
        </label>
        <label>
          Đến ngày
          <input type="date" value={to} onChange={(event) => setTo(event.target.value)} />
        </label>
      </div>

      {invalidRange && <p className="cp-error" role="alert">Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.</p>}
      {error && (
        <div className="cp-error" role="alert">
          <span>{error}</span>
          <button type="button" onClick={() => setRefreshKey((key) => key + 1)}>Thử lại</button>
        </div>
      )}
      {loading ? (
        <p className="cp-state" role="status">Đang tải dữ liệu…</p>
      ) : !error && !invalidRange && visibleSchedules.length === 0 ? (
        <p className="cp-state">Không tìm thấy lịch phù hợp với bộ lọc.</p>
      ) : !error && !invalidRange ? (
        <div className="cp-table-wrap">
          <table>
            <thead>
              <tr><th>Thời gian</th><th>Lớp học</th><th>Giảng viên</th><th>Phòng</th></tr>
            </thead>
            <tbody>
              {visibleSchedules.map((schedule) => (
                <tr key={schedule.maLichHoc}>
                  <td>
                    <strong>{formatDate(schedule.thoiGianBatDau, { weekday: 'short', day: '2-digit', month: '2-digit' })}</strong>
                    <span>
                      {formatDate(schedule.thoiGianBatDau, { hour: '2-digit', minute: '2-digit' })}
                      {' – '}
                      {formatDate(schedule.thoiGianKetThuc, { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </td>
                  <td>{schedule.tenLopHoc}</td>
                  <td>{schedule.tenGiangVien}</td>
                  <td>{schedule.tenPhongHoc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  );
}

const mount = document.getElementById('centerpro-react-root');
if (mount) {
  createRoot(mount).render(
    <ScheduleBoard
      classesApi={mount.dataset.classesApi}
      schedulesApi={mount.dataset.schedulesApi}
    />
  );
}
