import {
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  CircleAlert,
  Clock3,
  Database,
  Flag,
  Gauge,
  HeartHandshake,
  Link2,
  Mail,
  Play,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  UserRoundCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { team } from './data'

function LabHeader({ index, title, description }: { index: string; title: string; description: string }) {
  return (
    <div className="page-header day20-header">
      <div>
        <div className="eyebrow">{index} · DAY 20 LAB</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <span className="day20-badge">Retention · Engagement · Habit</span>
    </div>
  )
}

function MetricChip({ children, tone = 'green' }: { children: React.ReactNode; tone?: 'green' | 'blue' | 'amber' | 'coral' }) {
  return <span className={`metric-chip ${tone}`}>{children}</span>
}

export function LabOverviewPage() {
  const chain = [
    ['01', 'Use case', 'Email trường → kế hoạch đáng tin'],
    ['02', 'Core action', 'Kiểm tra nguồn và xác nhận nhiệm vụ'],
    ['03', 'Retention', 'Quay lại thực hiện core action theo tuần'],
    ['04', 'Activation', 'Thấy nhiệm vụ đã vào kế hoạch'],
    ['05', 'Habit & tracking', 'Trigger đúng nhịp, event đo được'],
  ]
  return (
    <div>
      <section className="lab-hero">
        <div>
          <span className="scenario-tag">DAY 20 · STUDYFLOW AI</span>
          <h1>Từ một email dễ bỏ sót<br /><em>đến kế hoạch học có thể tin cậy.</em></h1>
          <p>Day 20 tiếp tục prototype Day 18 và nối use case, hành vi tự nhiên, core action, retention, onboarding, habit loop và tracking thành một hệ thống đo lường thống nhất.</p>
          <div className="hero-actions">
            <Link className="button primary" to="/retention-canvas">Bắt đầu phân tích <ArrowRight size={17} /></Link>
            <Link className="button secondary" to="/onboarding"><Play size={16} /> Chạy flow tối ưu</Link>
          </div>
        </div>
        <div className="lab-hero-summary">
          <span className="mini-label">QUYẾT ĐỊNH CỐT LÕI</span>
          <strong>Weekly cadence</strong>
          <p>Nhu cầu xuất hiện vài lần mỗi tuần trong học kỳ, tăng mạnh gần deadline. Không ép StudyFlow thành sản phẩm phải mở hằng ngày.</p>
          <div><MetricChip>Weekly cohort retention</MetricChip><MetricChip tone="blue">Verified task</MetricChip></div>
        </div>
      </section>
      <section className="logic-chain">
        {chain.map(([n, title, detail], index) => (
          <div className="logic-step" key={n}>
            <span>{n}</span><strong>{title}</strong><small>{detail}</small>
            {index < chain.length - 1 && <ArrowRight size={16} />}
          </div>
        ))}
      </section>
      <section className="overview-grid lab-overview-grid">
        <div className="section-card span-two">
          <span className="mini-label">SCOPE</span><h2>Một use case chính</h2>
          <p className="lead-copy">Minh cần chuyển thông tin deadline trong email trường thành nhiệm vụ có thể kiểm tra và hành động, mà không mất quyền kiểm soát khi AI suy luận sai.</p>
          <div className="scope-callouts">
            <div><UserRoundCheck size={19} /><span><strong>Persona</strong>Minh · sinh viên năm 2</span></div>
            <div><Target size={19} /><span><strong>Outcome</strong>Không bỏ lỡ deadline</span></div>
            <div><Clock3 size={19} /><span><strong>Frequency</strong>2–4 lần/tuần trong học kỳ</span></div>
          </div>
        </div>
        <div className="section-card team-card">
          <span className="mini-label">NHÓM THỰC HIỆN</span><h2>StudyFlow Team</h2>
          {team.map((member) => <div className="member" key={member.id}><span className="member-avatar">{member.initials}</span><div><strong>{member.name}</strong><small>{member.id}</small></div></div>)}
          <div className="course-note"><CheckCircle2 size={17} /><span>Baseline chỉ giữ phần cần để audit<br /><strong>Day 20 là submission chính</strong></span></div>
        </div>
      </section>
    </div>
  )
}

export function CurrentStatePage() {
  const journey = [
    ['Entry', 'Mở StudyFlow', 'Keep'],
    ['Onboarding 1', 'Đọc khả năng và giới hạn AI', 'Simplify'],
    ['Onboarding 2', 'Chọn kết nối email hoặc nhập tay', 'Keep'],
    ['Onboarding 3', 'Thiết lập mức tự chủ và nhắc việc', 'Delay'],
    ['Workspace', 'Kiểm tra 3 trường AI trích xuất', 'Simplify'],
    ['Core action', 'Xác nhận tạo nhiệm vụ', 'Keep'],
    ['After state', 'Thông báo đã tạo nhiệm vụ', 'Simplify'],
  ]
  return (
    <div>
      <LabHeader index="00" title="Current State / Baseline" description="Chỉ giữ baseline cần thiết để audit thời gian tới first core action và chứng minh thay đổi của Day 20." />
      <div className="journey-board">
        {journey.map(([step, detail, label], index) => <div className="journey-row" key={step}><span className="journey-index">{index + 1}</span><div><small>{step}</small><strong>{detail}</strong></div><MetricChip tone={label === 'Keep' ? 'green' : label === 'Delay' ? 'amber' : 'blue'}>{label}</MetricChip></div>)}
      </div>
      <div className="audit-links">
        <Link to="/onboarding-audit"><Clock3 size={17} /> Xem audit chi tiết</Link>
        <Link to="/main-flow"><Mail size={17} /> Chạy first core action</Link>
        <Link to="/recovery"><RefreshCcw size={17} /> Kiểm tra recovery path</Link>
      </div>
      <div className="rationale-strip"><CircleAlert size={18} /><div><strong>Friction chính</strong><span>Quyền nhắc việc được hỏi trước khi Minh thấy nhiệm vụ đầu tiên vào kế hoạch. Bước này làm tăng cognitive load nhưng chưa tạo value.</span></div><Link to="/onboarding-audit">Xem audit <ArrowRight size={14} /></Link></div>
    </div>
  )
}

export function RetentionCanvasPage() {
  const rows = [
    ['The Problem', '“Tôi phải tự gom deadline từ nhiều email trường, mất thời gian kiểm tra lại và vẫn có thể bỏ sót việc quan trọng.”'],
    ['The Persona', 'Minh, sinh viên năm 2; học nhiều môn song song; dùng email trường nhưng chưa có quy trình quản lý deadline ổn định.'],
    ['Anti-persona', 'Sinh viên chỉ học một môn, không nhận thông báo qua email; hoặc đã có hệ thống tự động đồng bộ deadline đáng tin và không gặp vấn đề bỏ sót.'],
    ['The Why', 'Muốn biết chính xác việc gì cần làm và khi nào, giảm tải ghi nhớ nhưng vẫn kiểm soát được suy luận của AI.'],
    ['The Alternative', 'Đọc từng email, tự copy deadline vào lịch/to-do, đánh dấu sao, nhắn bạn cùng lớp hoặc dựa vào trí nhớ.'],
    ['The Frequency', '2–4 lần/tuần trong tuần học bình thường; có thể daily khi nhiều bài tập hoặc sát kỳ thi; giảm mạnh trong kỳ nghỉ.'],
  ]
  return (
    <div>
      <LabHeader index="01" title="Customer Retention Canvas" description="Use case được viết từ vấn đề và hành vi thật của sinh viên, không bắt đầu bằng tính năng AI." />
      <div className="canvas-table">
        {rows.map(([label, value]) => <div className="canvas-row" key={label}><strong>{label}</strong><p>{value}</p></div>)}
      </div>
      <div className="evidence-note"><ShieldCheck size={19} /><div><strong>Cơ sở suy luận frequency</strong><p>Alternative hiện tại chỉ được thực hiện khi có email học tập hoặc deadline mới. Vì vậy weekly là nhịp nền hợp lý hơn daily; daily chỉ là nhịp cao điểm theo mùa vụ.</p></div></div>
    </div>
  )
}

export function CoreActionPage() {
  return (
    <div>
      <LabHeader index="02" title="Core Action & Active User" description="Chỉ tính hành vi thể hiện Minh đã nhận value; không tính mở app, đăng nhập hay chỉ xem bản nháp." />
      <div className="core-action-hero">
        <span className="icon-tile mint"><CheckCircle2 size={24} /></span>
        <div><small>CORE ACTION</small><h2>Kiểm tra nguồn và xác nhận đưa một nhiệm vụ học tập vào kế hoạch.</h2><p>Hành vi này biến thông tin rời rạc thành một kế hoạch có thể hành động, đồng thời giữ quyền kiểm soát của Minh trước suy luận AI.</p></div>
      </div>
      <div className="definition-grid">
        <article><span>CORE JOB</span><strong>Biến email có deadline thành việc cần làm đáng tin.</strong></article>
        <article><span>VALUE SIGNAL</span><strong>Nhiệm vụ có title, môn, deadline và source đã được Minh duyệt.</strong></article>
        <article><span>COUNTED WHEN</span><strong>Task chuyển duy nhất từ draft → created sau thao tác xác nhận.</strong></article>
        <article><span>NOT COUNTED</span><strong>Mở app, xem email, sửa field nhưng chưa xác nhận, refresh hoặc retry.</strong></article>
      </div>
      <div className="active-definition"><Gauge size={24} /><div><small>ACTIVE USER DEFINITION</small><strong>Một user được tính là active trong tuần khi xác nhận ít nhất 01 nhiệm vụ có nguồn vào kế hoạch trong tuần đó.</strong></div></div>
    </div>
  )
}

export function RetentionMetricPage() {
  return (
    <div>
      <LabHeader index="03" title="Natural Frequency & Retention Metric" description="Cadence đo lường đi theo lúc vấn đề quay lại, không theo mong muốn buộc user mở app thường xuyên." />
      <div className="cadence-scale">
        <div><span>Ngày thường</span><strong>2–4 email/tuần</strong><p>Nhịp nền trong học kỳ</p></div>
        <ArrowRight size={18} />
        <div className="selected"><span>Metric window</span><strong>Weekly</strong><p>Phản ánh lần nhu cầu tiếp theo</p></div>
        <ArrowRight size={18} />
        <div><span>Mùa cao điểm</span><strong>Có thể daily</strong><p>Segment riêng, không đổi metric gốc</p></div>
      </div>
      <div className="metric-definition-card">
        <div><span className="mini-label">RETENTION METRIC ĐƯỢC CHỌN</span><h2>Weekly Core-Action Cohort Retention</h2><p>Tỷ lệ user đã activation ở tuần 0 quay lại xác nhận ít nhất một nhiệm vụ có nguồn trong tuần N.</p></div>
        <div className="formula-box"><strong>Retention tuần N</strong><span>Activated users có ≥1 <code>task_created</code> ở tuần N</span><i /> <span>Tổng activated users của cohort tuần 0</span></div>
      </div>
      <div className="segment-grid">
        <article><strong>Primary segment</strong><p>Sinh viên năm 2 · use case quản lý deadline từ email.</p></article>
        <article><strong>Companion metric</strong><p>WAU/MAU để theo dõi mức lặp theo tuần, không dùng làm North Star.</p></article>
        <article><strong>Không chọn D1</strong><p>Không có email mới mỗi ngày không đồng nghĩa user churn.</p></article>
      </div>
    </div>
  )
}

export function OnboardingAuditPage() {
  const stats = [
    ['Số bước tới core action', '5', '3'],
    ['Trường phải kiểm tra', '3', '3 trường đã prefill'],
    ['Permission trước core action', '2', '0 bắt buộc'],
    ['Time to First Core Action', '≈ 120 giây', '≈ 55 giây'],
    ['Time to Value', '≈ 130 giây', '≈ 60 giây'],
    ['Drop-off lớn nhất', 'Thiết lập agency', 'Chọn nguồn dữ liệu'],
  ]
  return (
    <div>
      <LabHeader index="04" title="Onboarding Audit" description="Current flow được audit bằng Keep, Remove, Delay và Simplify; thời gian là ước tính từ prototype, chưa phải dữ liệu production." />
      <div className="audit-flow">
        {[
          ['Value proposition', 'Simplify', 'Gộp lợi ích và giới hạn vào một màn hình ngắn.'],
          ['Chọn nguồn dữ liệu', 'Keep', 'Cần để tạo bản nháp đầu tiên; luôn có phương án không cấp quyền.'],
          ['Thiết lập agency', 'Delay', 'Chuyển sau evidence of value vì chưa cần cho core action đầu tiên.'],
          ['Review bản nháp', 'Simplify', 'Prefill từ email, đánh dấu rõ dữ kiện và suy luận.'],
          ['Xác nhận nhiệm vụ', 'Keep', 'Đây là first core action.'],
          ['Toast xác nhận', 'Simplify', 'Nâng thành evidence-of-value panel và next step rõ ràng.'],
        ].map(([name, label, reason], index) => <div key={name}><span>{index + 1}</span><div><strong>{name}</strong><p>{reason}</p></div><MetricChip tone={label === 'Keep' ? 'green' : label === 'Delay' ? 'amber' : 'blue'}>{label}</MetricChip></div>)}
      </div>
      <div className="before-after-table compact">
        <div className="table-head"><strong>Chỉ số</strong><strong>Current</strong><strong>Target</strong></div>
        {stats.map(([metric, before, after]) => <div key={metric}><span>{metric}</span><span>{before}</span><strong>{after}</strong></div>)}
      </div>
      <Link className="button primary audit-cta" to="/onboarding">Chạy redesigned onboarding <ArrowRight size={16} /></Link>
    </div>
  )
}

export function BeforeAfterPage() {
  const rows = [
    ['Số bước tới core action', '5', '3', 'Gộp giải thích; delay agency setup.'],
    ['Số trường phải nhập', '3 trường có thể sửa', '0 bắt buộc; 3 trường prefill', 'Chỉ sửa khi AI sai.'],
    ['Permission trước core action', 'Email + reminder', 'Không permission nào bắt buộc', 'Có sample/manual path.'],
    ['Time to First Core Action', '≈120 giây', '≈55 giây', 'Giảm hai bước trước value.'],
    ['Time to Value', '≈130 giây', '≈60 giây', 'Evidence of value hiện ngay sau xác nhận.'],
    ['Evidence of value', 'Toast ngắn', 'Task card + nguồn + next step', 'Làm outcome quan sát được.'],
    ['Recovery path', 'Sửa môn hoặc dừng reminder', 'Giữ hai flow + thêm no-permission path', 'Luôn quay lại core journey.'],
  ]
  return (
    <div>
      <LabHeader index="06" title="Before / After & Recovery" description="Các thay đổi được biểu diễn bằng bước, permission và thời gian cụ thể thay vì nhận xét chung rằng flow mới dễ hơn." />
      <div className="before-after-table">
        <div className="table-head four"><strong>Tiêu chí</strong><strong>Before</strong><strong>After</strong><strong>Vì sao?</strong></div>
        {rows.map(([metric, before, after, why]) => <div className="four" key={metric}><strong>{metric}</strong><span>{before}</span><span>{after}</span><p>{why}</p></div>)}
      </div>
      <div className="recovery-summary-grid">
        <article><Flag size={21} /><div><strong>AI gán sai môn</strong><p>Giữ deadline và nguồn đúng, hỏi môn cần sửa, xác nhận phạm vi cập nhật rồi đưa Minh về kế hoạch.</p><Link to="/recovery">Mở recovery <ArrowRight size={14} /></Link></div></article>
        <article><ShieldCheck size={21} /><div><strong>Từ chối permission</strong><p>Cho nhập thủ công hoặc dùng email mẫu; user vẫn hoàn thành first core action và có thể kết nối sau.</p><Link to="/onboarding">Thử no-permission path <ArrowRight size={14} /></Link></div></article>
      </div>
    </div>
  )
}

export function MeasurementPage() {
  const levels = [
    ['Traffic', 'Landing visitors', 'Chỉ dùng để hiểu acquisition'],
    ['Activation', 'Activation Rate · Time to Value', 'Đo lần đầu nhận value'],
    ['Core Action', 'Verified tasks created', 'Hành vi tạo value trực tiếp'],
    ['Retention', 'Weekly cohort retention · WAU/MAU', 'Đo quay lại đúng cadence'],
    ['Customer Value', 'Deadlines completed on time', 'Outcome dài hạn'],
  ]
  return (
    <div>
      <LabHeader index="07" title="Measurement Ladder" description="Chỉ giữ metric trả lời được câu hỏi sản phẩm; không đưa toàn bộ danh sách DAU/WAU/MAU vào dashboard." />
      <div className="measurement-ladder">
        {levels.map(([level, metric, purpose], index) => <div key={level}><span>{String(index + 1).padStart(2, '0')}</span><div><small>{level}</small><strong>{metric}</strong><p>{purpose}</p></div>{index < levels.length - 1 && <ArrowRight size={18} />}</div>)}
      </div>
      <div className="metric-selection-note"><Database size={20} /><div><strong>Metric bị loại khỏi primary set</strong><p>DAU và session length không đại diện tốt cho use case theo tuần. Chúng có thể tăng mà Minh vẫn không tạo được nhiệm vụ đáng tin hoặc vẫn bỏ lỡ deadline.</p></div></div>
    </div>
  )
}

export function NorthStarPage() {
  return (
    <div>
      <LabHeader index="08" title="North Star & Input Metrics" description="North Star phản ánh số lần StudyFlow thực sự biến thông tin học tập thành kế hoạch đã được người dùng tin tưởng." />
      <div className="north-star-map">
        <div className="input-stack">
          <article><MetricChip tone="blue">Leading</MetricChip><strong>Eligible emails processed / week</strong><p>Cơ hội tạo bản nháp có nguồn.</p></article>
          <article><MetricChip tone="blue">Leading</MetricChip><strong>Activation Rate</strong><p>Tỷ lệ user xác nhận task đầu tiên.</p></article>
          <article><MetricChip tone="blue">Leading</MetricChip><strong>Draft → confirmed rate</strong><p>Chất lượng và khả năng kiểm tra đề xuất.</p></article>
        </div>
        <ArrowRight size={25} />
        <div className="north-star-core"><Sparkles size={28} /><small>NORTH STAR METRIC</small><strong>Weekly Verified Tasks Added to Plan</strong><p>Số nhiệm vụ có nguồn được user kiểm tra và xác nhận đưa vào kế hoạch mỗi tuần.</p></div>
        <ArrowRight size={25} />
        <div className="long-term-result"><MetricChip tone="amber">Lagging</MetricChip><strong>Tỷ lệ deadline hoàn thành đúng hạn</strong><p>Customer value: giảm deadline bị bỏ lỡ và giảm tải ghi nhớ.</p></div>
      </div>
      <div className="tradeoff-card"><CircleAlert size={20} /><div><strong>Trade-off cần theo dõi</strong><p>Tăng số email được AI chuyển thành draft có thể làm North Star tăng, nhưng cũng tạo task rác và tăng tải review. Guardrail: false-positive correction rate và tỷ lệ task bị xóa trong 24 giờ.</p></div></div>
    </div>
  )
}

export function NatureNurturePage() {
  return (
    <div>
      <LabHeader index="09" title="Nature vs Nurture" description="Nurture hỗ trợ đúng thời điểm nhu cầu đã tồn tại; không tạo notification chỉ để kéo Minh quay lại app." />
      <div className="nature-nurture-grid">
        <section><span className="icon-tile mint"><Clock3 size={21} /></span><small>NATURE</small><h2>Deadline mới hoặc deadline sắp đến</h2><ul><li>2–4 lần/tuần trong học kỳ.</li><li>Daily ở tuần cao điểm.</li><li>Gần như không có trong kỳ nghỉ.</li></ul></section>
        <section><span className="icon-tile blue"><Bell size={21} /></span><small>NURTURE</small><h2>Digest và reminder theo rủi ro</h2><ul><li>Weekly digest vào đầu tuần.</li><li>Nhắc gần deadline khi task chưa hoàn thành.</li><li>Không gửi nếu không có thay đổi có giá trị.</li></ul></section>
      </div>
      <div className="trigger-table">
        <div><strong>Internal trigger</strong><span>“Tôi có thể đang quên một việc học quan trọng.”</span></div>
        <div><strong>External trigger</strong><span>Email trường mới; digest đầu tuần; reminder sát deadline đã được cho phép.</span></div>
        <div><strong>Nurture cadence</strong><span>Tối đa 01 digest/tuần + reminder theo từng deadline, có quiet hours và opt-out.</span></div>
        <div><strong>Impact metric</strong><span>Core-action conversion sau trigger; notification opt-out; weekly retention.</span></div>
      </div>
    </div>
  )
}

export function HookReviewPage() {
  const loop = [
    ['Trigger', 'Lo mình bỏ sót deadline / email học tập mới'],
    ['Action', 'Mở bản nháp và xác nhận hoặc sửa'],
    ['Variable Reward', 'The Self: kế hoạch rõ và cảm giác kiểm soát'],
    ['Investment', 'Task, correction và preference đã xác nhận'],
    ['Next Trigger', 'Digest/reminder đúng deadline tiếp theo'],
  ]
  return (
    <div>
      <LabHeader index="10" title="Hook Review" description="StudyFlow hướng tới routine theo tuần, không cố tạo thói quen mở app hằng ngày khi không có nhu cầu." />
      <div className="habit-decision"><HeartHandshake size={24} /><div><small>WHY HABIT?</small><strong>Routine kiểm tra kế hoạch theo tuần giúp Minh bỏ sót ít deadline hơn.</strong><p>Hành vi đủ gần weekly để hình thành routine; utility tăng khi hệ thống lưu task và preference. Không dùng streak hoặc reward giả.</p></div><MetricChip>Phù hợp có điều kiện</MetricChip></div>
      <div className="five-whys">
        <span className="mini-label">5 WHYS · BA INTERNAL TRIGGER CÓ THỂ CÓ</span>
        <div><strong>1. Lo bỏ sót deadline</strong><p>Xảy ra thường xuyên nhất khi email và môn học tăng.</p></div>
        <div><strong>2. Cảm thấy quá tải</strong><p>Xuất hiện khi phải tự gom thông tin từ nhiều nguồn.</p></div>
        <div><strong>3. Thiếu tin tưởng vào trí nhớ</strong><p>Thúc đẩy việc kiểm tra lại kế hoạch trước tuần mới.</p></div>
      </div>
      <div className="hook-loop">
        {loop.map(([title, detail], index) => <div key={title}><span>{index + 1}</span><strong>{title}</strong><p>{detail}</p>{index < loop.length - 1 && <ArrowRight size={16} />}</div>)}
      </div>
      <div className="trigger-table hook-details">
        <div><strong>External trigger</strong><span>Email học tập mới hoặc weekly digest xuất hiện ở inbox/notification center, không chen vào giờ học.</span></div>
        <div><strong>Action path · 3 bước</strong><span>Mở draft → kiểm tra field được đánh dấu → xác nhận đưa vào kế hoạch.</span></div>
        <div><strong>Motivation</strong><span>Giảm nỗi lo quên deadline và có một kế hoạch rõ mà không phải tự copy dữ liệu.</span></div>
        <div><strong>Investment → next trigger</strong><span>Task, correction và preference làm digest sau chính xác hơn; trigger tiếp theo đến khi có email mới hoặc đầu tuần kế tiếp.</span></div>
      </div>
      <div className="ability-grid">
        <article><small>RÀO CẢN · TIME</small><strong>Review quá lâu</strong><p>Test prefill 3 trường và đưa source cạnh suy luận.</p></article>
        <article><small>RÀO CẢN · BRAIN CYCLES</small><strong>Không biết AI suy luận gì</strong><p>Test nhãn “Dữ kiện / Suy luận” và confidence theo field.</p></article>
        <article><small>RÀO CẢN · NON-ROUTINE</small><strong>Chưa quen kiểm tra weekly</strong><p>Test digest đầu tuần có CTA vào đúng draft cần duyệt.</p></article>
      </div>
      <div className="user-impact"><ShieldCheck size={19} /><p><strong>User impact:</strong> Trigger phải có quiet hours, opt-out và chỉ xuất hiện khi có thông tin có giá trị. Investment không được dùng để tự động gửi email, nộp bài hoặc vượt quyền Minh đã cấp.</p></div>
    </div>
  )
}

export function TrackingPage() {
  const metrics = [
    ['Activation Rate', 'Users có task_created đầu tiên / users bắt đầu onboarding', 'Weekly cohort', 'persona=student_y2'],
    ['Time to Value', 'activation_at − onboarding_started_at', 'Per user; p50/p75', 'source_mode'],
    ['Weekly Retention', 'Activated users có core action tuần N / cohort tuần 0', 'Week N', 'academic_period'],
    ['North Star', 'COUNT(task_created), distinct task_id, source_verified=true', 'Weekly', 'course, source_mode'],
  ]
  const events = [
    ['onboarding_started', 'Màn hình onboarding đầu tiên hiển thị thành công', 'user_id, session_id, started_at'],
    ['source_selected', 'User chọn connect, manual hoặc sample', 'source_mode, permission_granted'],
    ['task_draft_viewed', 'Draft hợp lệ hiển thị cùng nguồn', 'task_id, source_id, confidence, course'],
    ['task_created', 'Task chuyển duy nhất từ draft → created', 'task_id, source_id, source_verified, created_at'],
    ['activation_reached', 'Evidence-of-value panel hiển thị sau task_created đầu tiên', 'task_id, time_to_value_ms'],
    ['reminder_enabled', 'User chủ động bật nhắc sau activation', 'task_id, cadence, timezone'],
  ]
  const metricQuestions = [
    ['Activation Rate', 'Bao nhiêu user bắt đầu onboarding đã nhận first value?', 'onboarding_started, task_created, activation_reached'],
    ['Time to Value', 'User mất bao lâu từ entry tới evidence of value?', 'onboarding_started, activation_reached'],
    ['Weekly Retention', 'Cohort đã activation có quay lại làm core action ở tuần N?', 'task_created, activation_reached'],
    ['North Star', 'Mỗi tuần có bao nhiêu nhiệm vụ có nguồn được xác nhận?', 'task_created'],
  ]
  const eventControls = [
    ['onboarding_started', 'user_id + session_id', 'Activation Rate, TTV', 'event_id; chỉ 1 lần/session'],
    ['source_selected', 'user_id + session_id', 'Activation funnel', 'Ghi lần thay đổi cuối trước khi tiếp tục'],
    ['task_draft_viewed', 'user_id + task_id', 'Draft → confirmed', '1 lần/task version; refresh không ghi lại'],
    ['task_created', 'user_id + task_id', 'Retention, North Star', 'Unique transition draft → created'],
    ['activation_reached', 'user_id + task_id', 'Activation Rate, TTV', 'Chỉ first activation/user'],
    ['reminder_enabled', 'user_id + task_id', 'Nurture impact', 'Unique state change false → true'],
  ]
  return (
    <div>
      <LabHeader index="11" title="Metric Tracking Requirement" description="Event chỉ tồn tại để tính các metric đã chọn; mỗi event có thời điểm ghi, identity, properties và quy tắc chống trùng." />
      <section className="tracking-section">
        <div className="section-title"><Database size={20} /><div><small>BẢNG ĐỊNH NGHĨA METRIC</small><h2>Metric → công thức → window → segment</h2></div></div>
        <div className="tracking-table metrics"><div className="table-head"><strong>Metric</strong><strong>Công thức</strong><strong>Window</strong><strong>Segment</strong></div>{metrics.map((row) => <div key={row[0]}>{row.map((cell, index) => index === 0 ? <strong key={cell}>{cell}</strong> : <span key={cell}>{cell}</span>)}</div>)}</div>
        <div className="metric-question-grid">{metricQuestions.map(([name, question, eventsNeeded]) => <article key={name}><strong>{name}</strong><p>{question}</p><span><b>Event cần có:</b> {eventsNeeded}</span></article>)}</div>
      </section>
      <section className="tracking-section">
        <div className="section-title"><Link2 size={20} /><div><small>EVENT REQUIREMENT</small><h2>Event tối thiểu để tính metric</h2></div></div>
        <div className="tracking-table events"><div className="table-head"><strong>Event</strong><strong>Ghi khi nào?</strong><strong>Properties chính</strong></div>{events.map((row) => <div key={row[0]}><code>{row[0]}</code><span>{row[1]}</span><span>{row[2]}</span></div>)}</div>
        <div className="tracking-table controls"><div className="table-head"><strong>Event</strong><strong>User identity</strong><strong>Metric sử dụng</strong><strong>Tránh ghi trùng</strong></div>{eventControls.map((row) => <div key={row[0]}><code>{row[0]}</code><span>{row[1]}</span><span>{row[2]}</span><span>{row[3]}</span></div>)}</div>
      </section>
      <div className="event-flow">
        {['onboarding_started', 'source_selected', 'task_draft_viewed', 'task_created', 'activation_reached'].map((event, index, list) => <div key={event}><code>{event}</code>{index < list.length - 1 && <ArrowRight size={15} />}</div>)}
      </div>
      <div className="acceptance-card"><span className="mini-label">TIÊU CHÍ NGHIỆM THU</span><div>{[
        'task_created chỉ ghi khi status chuyển draft → created; refresh/retry không tạo event mới.',
        'Mọi event có user_id, session_id, event_id và timestamp ISO 8601 theo UTC.',
        'task_id và source_id ổn định để deduplicate và truy vết nguồn.',
        'activation_reached chỉ ghi một lần cho mỗi user và tham chiếu task_created hợp lệ.',
        'Metric tính lại từ event phải khớp công thức và đúng timezone Asia/Ho_Chi_Minh khi group theo ngày.',
        'Không lưu nội dung email hoặc dữ liệu cá nhân không cần thiết trong event properties.',
      ].map((item) => <p key={item}><Check size={14} />{item}</p>)}</div></div>
    </div>
  )
}

export function Day20DemoPage() {
  const steps = [
    ['0:00–1:00', 'Problem, Persona, Why, Alternative', '/retention-canvas'],
    ['1:00–1:50', 'Frequency, Core Action, Active User', '/core-action'],
    ['1:50–2:40', 'Retention metric và cadence', '/retention-metric'],
    ['2:40–4:20', 'Audit, redesigned onboarding, first value', '/onboarding-audit'],
    ['4:20–5:15', 'North Star, inputs, leading/lagging', '/north-star'],
    ['5:15–6:20', 'Nature/Nurture và Hook Review', '/nature-nurture'],
    ['6:20–7:15', 'Tracking requirement', '/tracking'],
    ['7:15–8:00', 'Before/After và thay đổi quan trọng', '/before-after'],
  ]
  return (
    <div>
      <LabHeader index="12" title="Demo Path · 8 phút" description="Một đường chạy bám đúng thứ tự chấm, có route trực tiếp và thông điệp cần chốt ở từng phần." />
      <div className="demo-hero"><div><span className="mini-label">NHÓM THỰC HIỆN</span><h2>StudyFlow AI · Day 20</h2><div className="demo-team">{team.map((member) => <div key={member.id}><span>{member.initials}</span><p><strong>{member.name}</strong><small>{member.id}</small></p></div>)}</div></div><div className="demo-clock"><Timer size={30} /><strong>08:00</strong><span>Giới hạn demo</span></div></div>
      <div className="demo-timeline">{steps.map(([time, title, route], index) => <Link to={route} className="demo-step" key={time}><div className="demo-time">{time}</div><span className="demo-index">{index + 1}</span><div><small>PHẦN {index + 1}</small><h3>{title}</h3><p>{index === 3 ? 'Chạy live flow và chỉ rõ evidence of value.' : 'Chốt một quyết định và lý do.'}</p></div><ArrowRight size={18} /></Link>)}</div>
      <div className="demo-checklist"><div><span className="mini-label">TRƯỚC KHI DEMO</span><h2>Checklist</h2></div>{['Reset prototype', 'Desktop width', 'Không quá 8 phút', 'Kết bằng Before/After'].map((item) => <span key={item}><Check size={14} /> {item}</span>)}</div>
    </div>
  )
}
