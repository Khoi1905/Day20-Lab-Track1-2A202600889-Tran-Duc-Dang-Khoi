import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BrainCircuit,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock3,
  Database,
  Eye,
  Flag,
  History,
  House,
  Info,
  Link2,
  Mail,
  Map,
  PanelLeftClose,
  PanelLeftOpen,
  PencilLine,
  Play,
  RefreshCcw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  UserRoundCheck,
  X,
} from 'lucide-react'
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom'
import { evidence } from './data'
import {
  BeforeAfterPage,
  CoreActionPage,
  CurrentStatePage,
  Day20DemoPage,
  HookReviewPage,
  LabOverviewPage,
  MeasurementPage,
  NatureNurturePage,
  NorthStarPage,
  OnboardingAuditPage,
  RetentionCanvasPage,
  RetentionMetricPage,
  TrackingPage,
} from './Day20Pages'
import { initialState, prototypeReducer } from './state'
import type { AgencyLevel, PrototypeAction, PrototypeState } from './types'

interface PrototypeContextValue {
  state: PrototypeState
  dispatch: React.Dispatch<PrototypeAction>
}

const PrototypeContext = createContext<PrototypeContextValue | null>(null)

function usePrototype() {
  const value = useContext(PrototypeContext)
  if (!value) throw new Error('usePrototype must be used inside provider')
  return value
}

const navItems = [
  { to: '/', label: 'Lab overview', index: '00', icon: House },
  { to: '/current-state', label: 'Current State', index: '00', icon: History },
  { to: '/retention-canvas', label: 'Retention Canvas', index: '01', icon: UserRoundCheck },
  { to: '/core-action', label: 'Core Action', index: '02', icon: Target },
  { to: '/retention-metric', label: 'Retention Metric', index: '03', icon: Timer },
  { to: '/onboarding-audit', label: 'Onboarding Audit', index: '04', icon: Map },
  { to: '/onboarding', label: 'Redesigned Flow', index: '05', icon: Sparkles },
  { to: '/before-after', label: 'Before / After', index: '06', icon: RefreshCcw },
  { to: '/measurement', label: 'Measurement', index: '07', icon: Map },
  { to: '/north-star', label: 'North Star', index: '08', icon: Flag },
  { to: '/nature-nurture', label: 'Nature / Nurture', index: '09', icon: Bell },
  { to: '/hook-review', label: 'Hook Review', index: '10', icon: BrainCircuit },
  { to: '/tracking', label: 'Tracking', index: '11', icon: Database },
  { to: '/demo', label: 'Demo path', index: '12', icon: Play },
]

function App() {
  const [state, dispatch] = useReducer(prototypeReducer, initialState)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const value = useMemo(() => ({ state, dispatch }), [state])

  return (
    <PrototypeContext.Provider value={value}>
      <div className="app-shell">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="app-main">
          <Topbar onMenu={() => setSidebarOpen(true)} />
          <main className="page-shell">
            <Routes>
              <Route path="/" element={<LabOverviewPage />} />
              <Route path="/current-state" element={<CurrentStatePage />} />
              <Route path="/retention-canvas" element={<RetentionCanvasPage />} />
              <Route path="/core-action" element={<CoreActionPage />} />
              <Route path="/retention-metric" element={<RetentionMetricPage />} />
              <Route path="/onboarding-audit" element={<OnboardingAuditPage />} />
              <Route path="/onboarding" element={<OnboardingPage />} />
              <Route path="/main-flow" element={<MainFlowPage />} />
              <Route path="/recovery" element={<RecoveryPage />} />
              <Route path="/before-after" element={<BeforeAfterPage />} />
              <Route path="/measurement" element={<MeasurementPage />} />
              <Route path="/north-star" element={<NorthStarPage />} />
              <Route path="/nature-nurture" element={<NatureNurturePage />} />
              <Route path="/hook-review" element={<HookReviewPage />} />
              <Route path="/tracking" element={<TrackingPage />} />
              <Route path="/demo" element={<Day20DemoPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Toast />
        </div>
      </div>
    </PrototypeContext.Provider>
  )
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open && <button className="sidebar-scrim" aria-label="Đóng menu" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'is-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><BrainCircuit size={22} /></div>
          <div><strong>StudyFlow</strong><span>Retention Lab</span></div>
          <button className="mobile-close icon-button" aria-label="Đóng menu" onClick={onClose}><PanelLeftClose size={19} /></button>
        </div>
        <div className="nav-kicker">SUBMISSION MAP</div>
        <nav className="side-nav" aria-label="Điều hướng prototype">
          {navItems.map(({ to, label, index, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={onClose} className={({ isActive }) => isActive ? 'active' : ''}>
              <Icon size={17} /><span className="nav-index">{index}</span><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="team-stack"><div className="avatars"><span>ĐK</span><span>NK</span></div><div><strong>Nhóm StudyFlow</strong><small>02 thành viên · Track 1</small></div></div>
          <div className="privacy-pill"><ShieldCheck size={14} /> Dữ liệu mô phỏng</div>
        </div>
      </aside>
    </>
  )
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  const location = useLocation()
  const { dispatch } = usePrototype()
  const current = navItems.find((item) => item.to === location.pathname)
  const currentLabel = current?.label ?? (location.pathname === '/main-flow' ? 'First Core Action' : location.pathname === '/recovery' ? 'Recovery Path' : navItems[0].label)
  return (
    <header className="topbar">
      <button className="mobile-menu icon-button" aria-label="Mở menu" onClick={onMenu}><PanelLeftOpen size={20} /></button>
      <div className="breadcrumb"><span>Day 20 Lab</span><ChevronRight size={14} /><strong>{currentLabel}</strong></div>
      <div className="top-actions">
        <span className="prototype-status"><span /> Prototype tương tác</span>
        <button className="button ghost small" onClick={() => dispatch({ type: 'RESET' })}><RefreshCcw size={15} /> Đặt lại demo</button>
      </div>
    </header>
  )
}

function PageHeader({ eyebrow, title, description, aside }: { eyebrow: string; title: string; description: string; aside?: ReactNode }) {
  return <div className="page-header"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{aside}</div>
}

function OnboardingPage() {
  const { state, dispatch } = usePrototype()
  const navigate = useNavigate()
  const steps = [
    <div className="onboarding-content" key="welcome">
      <div className="onboarding-illustration"><div className="study-mark"><BrainCircuit size={34} /></div><div className="signal signal-a"><Mail size={16} /></div><div className="signal signal-b"><Bell size={16} /></div><div className="signal signal-c"><Check size={16} /></div></div>
      <span className="event-annotation">event · onboarding_started</span><span className="scenario-tag">VALUE PROPOSITION</span><h2>Biến email có deadline thành<br />kế hoạch trong khoảng 60 giây</h2><p>StudyFlow tạo một bản nháp có nguồn để bạn kiểm tra trước khi đưa vào kế hoạch. Không cần bật nhắc việc hoặc cấp quyền dài hạn để thử.</p>
      <div className="capability-grid"><div><span><Check size={15} /></span><strong>AI có thể</strong><p>Đọc dữ liệu được cấp quyền, trích xuất và đề xuất.</p></div><div><span className="no"><X size={15} /></span><strong>AI sẽ không</strong><p>Tự gửi email, nộp bài hoặc sửa dữ liệu trường.</p></div></div>
    </div>,
    <div className="onboarding-content align-left" key="data">
      <span className="event-annotation">event · source_selected</span><span className="scenario-tag">MINIMUM SETUP</span><h2>Chọn một nguồn để tạo<br />nhiệm vụ đầu tiên</h2><p>Kết nối email chỉ đọc hoặc tiếp tục bằng email mẫu. Cả hai lựa chọn đều dẫn tới cùng first core action.</p>
      <div className="choice-list">
        <button className={`choice-card ${state.connected ? 'selected' : ''}`} onClick={() => dispatch({ type: 'SET_CONNECTED', value: true })}><span className="choice-icon"><Mail size={20} /></span><span><strong>Kết nối email mẫu</strong><small>Chỉ đọc email có nhãn “Học tập” · Không gửi hoặc xóa</small></span><span className="radio">{state.connected && <Check size={13} />}</span></button>
        <button className={`choice-card ${!state.connected ? 'selected' : ''}`} onClick={() => dispatch({ type: 'SET_CONNECTED', value: false })}><span className="choice-icon muted"><PencilLine size={20} /></span><span><strong>Dùng email mẫu</strong><small>Không cấp quyền · Có thể kết nối hoặc nhập tay sau</small></span><span className="radio">{!state.connected && <Check size={13} />}</span></button>
      </div>
      <div className="privacy-note"><ShieldCheck size={17} /><span><strong>Phạm vi dữ liệu rõ ràng</strong><br />Có thể hoàn thành core action mà không cấp quyền email.</span></div>
    </div>,
  ]
  const finish = () => { dispatch({ type: 'COMPLETE_ONBOARDING' }); navigate('/main-flow') }
  return (
    <div>
      <PageHeader eyebrow="05 · REDESIGNED ONBOARDING" title="Tới first core action trước khi hỏi quyền mở rộng" description="Hai bước minimum setup, sau đó Minh trực tiếp kiểm tra và xác nhận một nhiệm vụ thật." />
      <div className="onboarding-shell">
        <div className="stepper two-steps">{['Hiểu first value', 'Chọn nguồn tối thiểu'].map((label, index) => <div className={`${index === state.onboardingStep ? 'current' : ''} ${index < state.onboardingStep ? 'done' : ''}`} key={label}><span>{index < state.onboardingStep ? <Check size={14} /> : index + 1}</span><small>{label}</small></div>)}</div>
        <div className="onboarding-stage">{steps[state.onboardingStep]}</div>
        <div className="onboarding-footer"><button className="button ghost" disabled={state.onboardingStep === 0} onClick={() => dispatch({ type: 'PREVIOUS_ONBOARDING' })}><ArrowLeft size={16} /> Quay lại</button><span>Bước {state.onboardingStep + 1} / 2</span>{state.onboardingStep < 1 ? <button className="button primary" onClick={() => dispatch({ type: 'NEXT_ONBOARDING' })}>Tiếp tục <ArrowRight size={16} /></button> : <button className="button primary" onClick={finish}>Xem nhiệm vụ AI đề xuất <ArrowRight size={16} /></button>}</div>
      </div>
      <RationaleStrip text="Reminder permission được delay tới sau first value. Nếu từ chối email permission, Minh vẫn đi tiếp bằng dữ liệu mẫu." />
    </div>
  )
}

function MainFlowPage() {
  const { state, dispatch } = usePrototype()
  const [showEvidence, setShowEvidence] = useState(true)
  return (
    <div>
      <PageHeader eyebrow="05 · FIRST CORE ACTION" title="Kiểm tra nguồn và đưa nhiệm vụ vào kế hoạch" description="AI prefill dữ kiện, đánh dấu suy luận và chỉ tạo nhiệm vụ sau một xác nhận có chủ ý." aside={<AgencyBadge level="ASK" />} />
      {!state.connected && <div className="source-mode-banner"><ShieldCheck size={17} /><span><strong>No-permission recovery:</strong> Minh đang dùng email mẫu. Không cần kết nối hộp thư để hoàn thành first core action.</span><button className="button ghost small" onClick={() => dispatch({ type: 'SET_CONNECTED', value: true })}>Kết nối sau</button></div>}
      <div className="workspace-grid">
        <section className="mail-panel panel">
          <div className="panel-top"><div><span className="mail-app-icon"><Mail size={18} /></span><strong>{state.connected ? 'Hộp thư học tập' : 'Email mẫu để trải nghiệm'}</strong></div><span className="sync"><i /> {state.connected ? 'Đã đồng bộ' : 'Không dùng dữ liệu thật'}</span></div>
          <div className="mail-meta"><span className="sender-avatar">MA</span><div><strong>PGS. Nguyễn Minh Anh</strong><small>Đến tôi · {evidence.receivedAt}</small></div><span className="source-chip">NGUỒN GỐC</span></div>
          <h2>Yêu cầu nộp bài Human-Centered AI</h2><p>Chào các em,</p><p>Các nhóm nộp bản phân tích <mark>Human-Centered AI</mark> trước <mark>23:59 thứ Sáu, ngày 26/06</mark>.</p><p>Bài nộp gồm prototype và phần giải thích quyết định thiết kế.</p><p>Thân,<br />Minh Anh</p>
          <div className="mail-footer"><Database size={15} /> Chỉ đọc · Email không bị thay đổi</div>
        </section>
        <section className="analysis-panel panel">
          <span className="event-annotation">event · task_draft_viewed</span><div className="ai-heading"><span><Sparkles size={18} /></span><div><small>STUDYFLOW ĐANG ĐỀ XUẤT</small><h2>Tạo một nhiệm vụ mới</h2></div><span className="draft-badge">BẢN NHÁP</span></div>
          <div className="confidence-box"><div className="confidence-ring"><strong>{state.task.confidence}%</strong></div><div><strong>Cần bạn kiểm tra một suy luận</strong><p>Deadline có bằng chứng rõ. Môn học được suy ra từ ngữ cảnh.</p></div></div>
          <label className="field"><span>Tên nhiệm vụ <b className="fact-label">DỮ KIỆN</b></span><input value={state.task.title} onChange={(e) => dispatch({ type: 'EDIT_TASK', field: 'title', value: e.target.value })} /></label>
          <label className="field uncertain"><span>Môn học <b className="inference-label">SUY LUẬN AI</b></span><select value={state.task.course} onChange={(e) => dispatch({ type: 'EDIT_TASK', field: 'course', value: e.target.value })}><option>Thiết kế tương tác</option><option>AI ứng dụng</option><option>Quản trị sản phẩm</option></select><small><CircleAlert size={13} /> Email không ghi rõ mã học phần</small></label>
          <label className="field"><span>Deadline <b className="fact-label">DỮ KIỆN</b></span><input value={state.task.deadline} onChange={(e) => dispatch({ type: 'EDIT_TASK', field: 'deadline', value: e.target.value })} /></label>
          <button className="evidence-toggle" onClick={() => setShowEvidence(!showEvidence)}><Eye size={16} /> {showEvidence ? 'Ẩn' : 'Xem'} bằng chứng <ChevronRight className={showEvidence ? 'rotated' : ''} size={16} /></button>
          {showEvidence && <div className="evidence-box"><div><Link2 size={15} /><strong>{evidence.source}</strong></div><blockquote>“{evidence.excerpt}”</blockquote><small><Clock3 size={12} /> {evidence.freshness}</small></div>}
          <div className="panel-actions"><button className="button ghost">Bỏ qua</button>{state.task.status === 'draft' ? <button className="button primary" onClick={() => dispatch({ type: 'CREATE_TASK' })}><Check size={16} /> Xác nhận đưa vào kế hoạch</button> : <span className="button success"><CheckCircle2 size={16} /> Đã xác nhận</span>}</div>
        </section>
      </div>
      {state.task.status === 'created' && <section className="activation-panel">
        <div className="activation-icon"><CheckCircle2 size={31} /></div>
        <div className="activation-copy"><span className="event-annotation">events · task_created → activation_reached</span><small>FIRST VALUE · ACTIVATION</small><h2>Nhiệm vụ đã có trong kế hoạch của Minh</h2><p><strong>{state.task.title}</strong> · {state.task.deadline}<br />Nguồn email được lưu cạnh nhiệm vụ để kiểm tra lại bất cứ lúc nào.</p><div className="activation-evidence"><span><Link2 size={14} /> Có nguồn</span><span><ShieldCheck size={14} /> Đã xác nhận</span><span><Clock3 size={14} /> TTV mục tiêu ≈ 60 giây</span></div></div>
        <div className="delayed-permission"><small>OPTIONAL · SAU FIRST VALUE</small><strong>Bật nhắc deadline?</strong><p>Có thể thay đổi hoặc tắt bất cứ lúc nào.</p><button className={`button ${state.reminderPermission ? 'success' : 'secondary'}`} onClick={() => dispatch({ type: 'SET_REMINDER_PERMISSION', value: !state.reminderPermission })}><Bell size={15} /> {state.reminderPermission ? 'Đã bật nhắc việc' : 'Bật nhắc việc'}</button><Link to="/before-after">Để sau · xem Before/After <ArrowRight size={13} /></Link></div>
      </section>}
      <RationaleStrip text="ASK vì môn học là suy luận quan trọng. Email nguồn nằm ngay cạnh bản nháp để lỗi dễ phát hiện trước khi ảnh hưởng kế hoạch." link="/core-action" />
    </div>
  )
}

function RecoveryPage() {
  const { state, dispatch } = usePrototype()
  const [activeTab, setActiveTab] = useState<'course' | 'reminder'>('course')
  const [correctionOpen, setCorrectionOpen] = useState(false)
  return (
    <div>
      <PageHeader eyebrow="06 · RECOVERY PATH" title="Không dừng ở báo lỗi — đưa user trở lại core journey" description="Giữ lại phần dữ liệu đúng, sửa đúng phạm vi và trả Minh về kế hoạch có thể tiếp tục sử dụng." aside={<div className="recovery-score"><RotateCcw size={17} /><span>2 recovery loops<br /><strong>hoàn chỉnh</strong></span></div>} />
      <div className="segmented-tabs"><button className={activeTab === 'course' ? 'active' : ''} onClick={() => setActiveTab('course')}><CircleAlert size={16} /> AI gán sai môn học</button><button className={activeTab === 'reminder' ? 'active' : ''} onClick={() => setActiveTab('reminder')}><Bell size={16} /> Nhắc việc lỗi thời</button></div>
      {activeTab === 'course' ? <div className="recovery-layout">
        <section className="panel recovery-main">
          <div className="recovery-status"><span className="warning-icon"><CircleAlert size={22} /></span><div><small>BẠN ĐANG KIỂM TRA SUY LUẬN CỦA AI</small><h2>{state.task.title}</h2></div></div>
          <div className="recovery-fields"><div><span>Deadline · dữ kiện</span><strong>{state.task.deadline}</strong><em className="verified"><Check size={12} /> Có nguồn</em></div><div className={!state.courseCorrected ? 'wrong-field' : 'correct-field'}><span>Môn học · suy luận AI</span><strong>{state.task.course}</strong><em>{state.courseCorrected ? <><Check size={12} /> Đã xác nhận</> : <>72% chắc chắn</>}</em></div></div>
          {!state.courseCorrected && !correctionOpen && <button className="button danger-outline" onClick={() => setCorrectionOpen(true)}><Flag size={16} /> Môn học này không đúng</button>}
          {correctionOpen && !state.courseCorrected && <div className="correction-box"><div><strong>Bạn đang sửa lỗi gì?</strong><button className="icon-button" aria-label="Đóng" onClick={() => setCorrectionOpen(false)}><X size={16} /></button></div><label><span>Môn học đúng</span><select defaultValue="AI ứng dụng" id="correct-course"><option>AI ứng dụng</option><option>Quản trị sản phẩm</option><option>Thiết kế tương tác</option></select></label><div className="safe-update"><ShieldCheck size={15} /><span>Chỉ sửa môn học và kế hoạch liên quan. Deadline cùng email nguồn được giữ nguyên.</span></div><button className="button primary" onClick={() => dispatch({ type: 'CORRECT_COURSE', course: (document.getElementById('correct-course') as HTMLSelectElement).value })}><Check size={16} /> Xác nhận sửa</button></div>}
          {state.courseCorrected && <div className="recovery-success"><CheckCircle2 size={24} /><div><h3>Đã khôi phục kế hoạch</h3><p>Môn học đã đổi thành <strong>{state.task.course}</strong>. Deadline và email nguồn vẫn được giữ.</p><div className="memory-choice"><Info size={14} /> Chưa dùng sửa đổi này làm quy tắc cho email khác.</div><Link className="button secondary" to="/before-after">Quay lại Before/After <ArrowRight size={15} /></Link></div></div>}
        </section><RecoveryTimeline current={state.courseCorrected ? 6 : correctionOpen ? 3 : 1} />
      </div> : <div className="recovery-layout">
        <section className="panel recovery-main">
          <div className="recovery-status"><span className="warning-icon amber"><Bell size={22} /></span><div><small>LỜI NHẮC ĐANG HOẠT ĐỘNG</small><h2>Deadline bài Human-Centered AI</h2></div>{state.reminderActive && <span className="live-badge"><i /> Đang nhắc</span>}</div>
          {state.reminderActive ? <><div className="reminder-card"><Clock3 size={19} /><div><strong>Còn 4 ngày để hoàn thành</strong><p>StudyFlow sẽ nhắc lại vào 19:00 hôm nay.</p></div></div><h3 className="question-title">Thông tin nào đã thay đổi?</h3><div className="reason-grid">{['Đã hoàn thành ngoài hệ thống', 'Deadline đã được gia hạn', 'Nhiệm vụ đã bị hủy', 'Chỉ dừng lời nhắc này'].map((reason) => <button key={reason} onClick={() => dispatch({ type: 'STOP_REMINDER', reason })}>{reason}<ChevronRight size={15} /></button>)}</div><p className="microcopy">Một lựa chọn ngắn giúp StudyFlow khôi phục đúng mà không bắt bạn kể lại từ đầu.</p></> : <div className="recovery-success large"><CheckCircle2 size={27} /><div><h3>Đã dừng nhắc sai</h3><p>Lý do: <strong>{state.reminderReason}</strong></p><div className="memory-choice"><Info size={14} /> Chỉ cập nhật nhiệm vụ này. Bạn có thể bật lại lời nhắc từ danh sách.</div><Link className="button secondary" to="/before-after">Quay lại Before/After <ArrowRight size={15} /></Link></div></div>}
        </section><RecoveryTimeline current={state.reminderActive ? 1 : 6} />
      </div>}
      <RationaleStrip text="Recovery không kết thúc ở màn hình lỗi: hệ thống giữ phần đúng, xác nhận phạm vi sửa và trả user về kế hoạch." link="/before-after" />
    </div>
  )
}

function RecoveryTimeline({ current }: { current: number }) {
  const steps = ['AI sai hoặc thiếu bối cảnh', 'Người dùng phát hiện', 'Phản hồi cụ thể', 'Hệ thống xác nhận', 'Đề xuất khôi phục', 'Người dùng đi tiếp', 'Nói rõ điều được ghi nhớ']
  return <aside className="recovery-timeline"><span className="mini-label">VÒNG RECOVERY</span><h3>Không mất phần công việc còn đúng</h3>{steps.map((step, index) => <div className={`${index <= current ? 'passed' : ''} ${index === current ? 'current' : ''}`} key={step}><span>{index < current ? <Check size={12} /> : index + 1}</span><p>{step}</p></div>)}</aside>
}

function AgencyBadge({ level }: { level: AgencyLevel }) {
  return <span className={`agency-badge ${level.toLowerCase()}`}>{level === 'ASK' ? 'ASK · Hỏi trước' : level}</span>
}

function RationaleStrip({ text, link }: { text: string; link?: string }) {
  return <div className="rationale-strip"><Target size={18} /><div><strong>Product rationale</strong><span>{text}</span></div>{link && <Link to={link}>Xem phần liên quan <ArrowRight size={14} /></Link>}</div>
}

function Toast() {
  const { state, dispatch } = usePrototype()
  if (!state.lastMessage) return null
  return <div className="toast" role="status"><CheckCircle2 size={18} /><span>{state.lastMessage}</span><button aria-label="Đóng thông báo" onClick={() => dispatch({ type: 'DISMISS_MESSAGE' })}><X size={16} /></button></div>
}

export default App
