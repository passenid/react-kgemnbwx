import React, { useMemo, useState } from 'react'

export default function StudentActivityTracker() {
  const [page, setPage] = useState('home')
  const [selectedStudent, setSelectedStudent] = useState(null)

  const [records, setRecords] = useState([
    {
      id: 1,
      grade: 2,
      classNum: 3,
      number: 15,
      name: '김민수',
      date: '2026-05-27',
      activity: '영어 발표 활동에서 뛰어난 의사소통 능력을 보였으며 팀 활동에 적극적으로 참여함.',
    },
    {
      id: 2,
      grade: 2,
      classNum: 3,
      number: 15,
      name: '김민수',
      date: '2026-05-20',
      activity: '모둠 토의에서 의견 조율 역할을 수행하며 협업 능력을 보여줌.',
    },
  ])

  const [form, setForm] = useState({
    grade: 1,
    classNum: 1,
    number: 1,
    name: '',
    date: new Date().toISOString().slice(0, 10),
    activity: '',
  })

  const groupedStudents = useMemo(() => {
    const map = {}
    records.forEach((record) => {
      const key = `${record.grade}-${record.classNum}-${record.number}-${record.name}`
      if (!map[key]) {
        map[key] = {
          grade: record.grade,
          classNum: record.classNum,
          number: record.number,
          name: record.name,
          latestDate: record.date,
          count: 0,
        }
      }
      map[key].count += 1
      if (record.date > map[key].latestDate) {
        map[key].latestDate = record.date
      }
    })
    return Object.values(map).sort((a, b) => {
      if (a.grade !== b.grade) return a.grade - b.grade
      if (a.classNum !== b.classNum) return a.classNum - b.classNum
      return a.number - b.number
    })
  }, [records])

  const studentRecords = records
    .filter(
      (r) =>
        selectedStudent &&
        r.grade === selectedStudent.grade &&
        r.classNum === selectedStudent.classNum &&
        r.number === selectedStudent.number &&
        r.name === selectedStudent.name
    )
    .sort((a, b) => b.date.localeCompare(a.date))

  const saveRecord = () => {
    if (!form.name || !form.activity) {
      alert('이름과 활동 내용을 입력하세요.')
      return
    }
    const newRecord = { ...form, id: Date.now() }
    setRecords((prev) => [...prev, newRecord])
    setForm({
      grade: 1,
      classNum: 1,
      number: 1,
      name: '',
      date: new Date().toISOString().slice(0, 10),
      activity: '',
    })
    setPage('home')
  }

  const downloadCSV = () => {
    const header = ['학년', '반', '번호', '이름', '날짜', '활동내용']
    const rows = records.map((r) => [r.grade, r.classNum, r.number, r.name, r.date, r.activity])
    const csvContent = [header, ...rows]
      .map((row) => row.map((item) => `"${item}"`).join(','))
      .join('\n')
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = '학생활동기록.csv'
    link.click()
  }

  // 파스텔 색상 팔레트
  const pastel = {
    pageBg: '#f0f4ff',
    cardBg: '#ffffff',
    headerBg: '#e8eeff',
    gradeBtnActive: '#a5b4fc',   // 인디고 파스텔
    classBtnActive: '#86efac',   // 그린 파스텔
    numBtnActive: '#fcd34d',     // 옐로 파스텔
    saveBtnBg: '#a5b4fc',
    csvBtnBg: '#86efac',
    inputBtnBg: '#fbcfe8',       // 핑크 파스텔
    homeBtnBg: '#e2e8f0',
    tableHead: '#e8eeff',
    borderColor: '#e2e8f0',
    textMain: '#374151',
    textSub: '#6b7280',
    textLink: '#6366f1',
    recordBg: '#f8f9ff',
  }

  const HomeButton = () => (
    <button
      onClick={() => setPage('home')}
      style={{
        background: pastel.homeBtnBg,
        color: pastel.textMain,
        border: 'none',
        borderRadius: '1rem',
        padding: '0.5rem 1.25rem',
        fontWeight: 600,
        cursor: 'pointer',
        fontSize: '0.95rem',
        transition: 'background 0.2s',
      }}
    >
      ← 홈으로
    </button>
  )

  const ToggleBtn = ({ active, onClick, children, activeColor }) => (
    <button
      onClick={onClick}
      style={{
        padding: '0.45rem 1rem',
        borderRadius: '999px',
        border: `2px solid ${active ? activeColor : pastel.borderColor}`,
        background: active ? activeColor : '#fff',
        color: pastel.textMain,
        fontWeight: active ? 700 : 400,
        cursor: 'pointer',
        fontSize: '0.9rem',
        transition: 'all 0.15s',
        boxShadow: active ? '0 2px 8px rgba(0,0,0,0.10)' : 'none',
      }}
    >
      {children}
    </button>
  )

  return (
    <div style={{ minHeight: '100vh', background: pastel.pageBg, padding: '1.25rem', fontFamily: "'Noto Sans KR', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        input, textarea { font-family: inherit; }
        table { border-collapse: collapse; }
      `}</style>

      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* 헤더 */}
        <header style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: pastel.headerBg,
          borderRadius: '1.25rem',
          padding: '1rem 1.5rem',
          marginBottom: '1.5rem',
          boxShadow: '0 2px 12px rgba(99,102,241,0.07)',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}>
          <h1 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: '#4338ca', letterSpacing: '-0.02em' }}>
            📋 학생 활동 기록 시스템
          </h1>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setPage('input')}
              style={{
                background: pastel.inputBtnBg,
                color: '#be185d',
                border: 'none',
                borderRadius: '1rem',
                padding: '0.5rem 1.25rem',
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: '0.95rem',
                boxShadow: '0 2px 8px rgba(251,207,232,0.4)',
              }}
            >
              ✏️ 활동 입력
            </button>
            <button
              onClick={downloadCSV}
              style={{
                background: pastel.csvBtnBg,
                color: '#166534',
                border: 'none',
                borderRadius: '1rem',
                padding: '0.5rem 1.25rem',
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: '0.95rem',
                boxShadow: '0 2px 8px rgba(134,239,172,0.4)',
              }}
            >
              📥 엑셀 다운로드
            </button>
          </div>
        </header>

        {/* 홈 */}
        {page === 'home' && (
          <main style={{ background: pastel.cardBg, borderRadius: '1.25rem', overflow: 'hidden', boxShadow: '0 2px 16px rgba(99,102,241,0.07)' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', minWidth: '600px', fontSize: '0.95rem' }}>
                <thead>
                  <tr style={{ background: pastel.tableHead }}>
                    {['학년', '반', '번호', '이름', '최근 기록 날짜', '기록 수'].map((h) => (
                      <th key={h} style={{ padding: '0.85rem 1rem', textAlign: 'left', fontWeight: 600, color: '#4338ca', borderBottom: `2px solid ${pastel.borderColor}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {groupedStudents.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: pastel.textSub }}>기록된 학생이 없습니다.</td>
                    </tr>
                  ) : groupedStudents.map((student, index) => (
                    <tr key={index} style={{ borderBottom: `1px solid ${pastel.borderColor}`, transition: 'background 0.15s' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#f5f3ff'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '0.8rem 1rem' }}>{student.grade}학년</td>
                      <td style={{ padding: '0.8rem 1rem' }}>{student.classNum}반</td>
                      <td style={{ padding: '0.8rem 1rem' }}>{student.number}번</td>
                      <td style={{ padding: '0.8rem 1rem' }}>
                        <button
                          style={{ background: 'none', border: 'none', color: pastel.textLink, cursor: 'pointer', fontWeight: 600, textDecoration: 'underline', fontSize: '0.95rem' }}
                          onClick={() => { setSelectedStudent(student); setPage('detail') }}
                        >
                          {student.name}
                        </button>
                      </td>
                      <td style={{ padding: '0.8rem 1rem', color: pastel.textSub }}>{student.latestDate}</td>
                      <td style={{ padding: '0.8rem 1rem' }}>
                        <span style={{ background: '#e0e7ff', color: '#3730a3', borderRadius: '999px', padding: '0.2rem 0.75rem', fontWeight: 600, fontSize: '0.85rem' }}>{student.count}건</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </main>
        )}

        {/* 입력 */}
        {page === 'input' && (
          <section style={{ background: pastel.cardBg, borderRadius: '1.25rem', padding: '1.5rem', boxShadow: '0 2px 16px rgba(99,102,241,0.07)' }}>
            {/* 상단: 제목 + 홈 버튼 우측 */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#4338ca' }}>✏️ 활동 입력</h2>
              <HomeButton />
            </div>

            {/* 학년 토글 */}
            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ fontWeight: 600, marginBottom: '0.6rem', color: pastel.textMain }}>학년</div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {[1, 2, 3].map((grade) => (
                  <ToggleBtn key={grade} active={form.grade === grade} activeColor={pastel.gradeBtnActive} onClick={() => setForm({ ...form, grade })}>
                    {grade}학년
                  </ToggleBtn>
                ))}
              </div>
            </div>

            {/* 반 토글 */}
            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ fontWeight: 600, marginBottom: '0.6rem', color: pastel.textMain }}>반</div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {Array.from({ length: 9 }, (_, i) => i + 1).map((cls) => (
                  <ToggleBtn key={cls} active={form.classNum === cls} activeColor={pastel.classBtnActive} onClick={() => setForm({ ...form, classNum: cls })}>
                    {cls}반
                  </ToggleBtn>
                ))}
              </div>
            </div>

            {/* 번호 토글 */}
            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ fontWeight: 600, marginBottom: '0.6rem', color: pastel.textMain }}>번호</div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {Array.from({ length: 30 }, (_, i) => i + 1).map((num) => (
                  <ToggleBtn key={num} active={form.number === num} activeColor={pastel.numBtnActive} onClick={() => setForm({ ...form, number: num })}>
                    {num}
                  </ToggleBtn>
                ))}
              </div>
            </div>

            {/* 이름 + 날짜 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem', color: pastel.textMain }}>이름</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="학생 이름 입력"
                  style={{
                    width: '100%',
                    border: `1.5px solid ${pastel.borderColor}`,
                    borderRadius: '0.75rem',
                    padding: '0.7rem 1rem',
                    fontSize: '1rem',
                    outline: 'none',
                    background: '#fafbff',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem', color: pastel.textMain }}>날짜</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  style={{
                    width: '100%',
                    border: `1.5px solid ${pastel.borderColor}`,
                    borderRadius: '0.75rem',
                    padding: '0.7rem 1rem',
                    fontSize: '1rem',
                    outline: 'none',
                    background: '#fafbff',
                  }}
                />
              </div>
            </div>

            {/* 활동 내용 — 가로 꽉 채움 */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem', color: pastel.textMain }}>활동 내용</label>
              <textarea
                rows={8}
                value={form.activity}
                onChange={(e) => setForm({ ...form, activity: e.target.value })}
                placeholder="활동 내용을 자세히 입력하세요"
                style={{
                  width: '100%',
                  border: `1.5px solid ${pastel.borderColor}`,
                  borderRadius: '0.75rem',
                  padding: '0.85rem 1rem',
                  fontSize: '1rem',
                  outline: 'none',
                  background: '#fafbff',
                  resize: 'vertical',
                  lineHeight: 1.7,
                  display: 'block',
                }}
              />
            </div>

            {/* 저장 버튼 */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button
                onClick={saveRecord}
                style={{
                  background: pastel.saveBtnBg,
                  color: '#312e81',
                  border: 'none',
                  borderRadius: '1rem',
                  padding: '0.7rem 2rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontSize: '1rem',
                  boxShadow: '0 2px 8px rgba(165,180,252,0.4)',
                }}
              >
                💾 저장
              </button>
            </div>
          </section>
        )}

        {/* 상세 */}
        {page === 'detail' && selectedStudent && (
          <section style={{ background: pastel.cardBg, borderRadius: '1.25rem', padding: '1.5rem', boxShadow: '0 2px 16px rgba(99,102,241,0.07)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1.5rem', gap: '1rem', flexWrap: 'wrap' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#4338ca' }}>📄 학생 활동 기록</h2>
                <div style={{ marginTop: '0.4rem', color: pastel.textSub, fontSize: '0.95rem' }}>
                  {selectedStudent.grade}학년 {selectedStudent.classNum}반 {selectedStudent.number}번 &nbsp;/&nbsp; <strong style={{ color: pastel.textMain }}>{selectedStudent.name}</strong>
                </div>
              </div>
              {/* 홈 버튼 우측 상단 */}
              <HomeButton />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {studentRecords.map((record) => (
                <div
                  key={record.id}
                  style={{
                    border: `1.5px solid ${pastel.borderColor}`,
                    borderRadius: '1rem',
                    padding: '1rem 1.25rem',
                    background: pastel.recordBg,
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: '0.5rem', color: '#6366f1', fontSize: '0.9rem' }}>{record.date}</div>
                  <div style={{ lineHeight: 1.75, color: pastel.textMain, whiteSpace: 'pre-wrap' }}>{record.activity}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        <footer style={{ textAlign: 'center', fontSize: '0.8rem', color: pastel.textSub, marginTop: '2rem', paddingBottom: '1.5rem' }}>
          모바일과 PC에서 모두 사용할 수 있도록 제작된 학생 활동 기록 웹앱
        </footer>
      </div>
    </div>
  )
}
