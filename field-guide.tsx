import { Icon, TerminalDialog } from './presentation'

export function FieldGuide({onClose}:{onClose:()=>void}) {
  return <TerminalDialog label="Sổ tay hướng dẫn chơi" onDismiss={onClose}>
    <article className="field-guide" lang="vi">
      <header className="field-guide-cover">
        <div><p>SCAM SHIFT / FIELD MANUAL</p><h2>Sổ tay ca trực</h2></div>
        <Icon name="directory"/>
        <button className="close" aria-label="Đóng" onClick={onClose} autoFocus>×</button>
      </header>
      <div className="field-guide-spread">
        <section className="field-guide-page">
          <h3><span aria-hidden="true">01</span>Chọn tài liệu căn cứ</h3>
          <ol className="field-guide-steps">
            <li><div><strong><Icon name="document"/>Đọc lời khẳng định</strong>Xác định chi tiết cần kiểm tra, như người nhận, số tiền hoặc thời điểm.</div></li>
            <li><div><strong><Icon name="browser"/>Tìm nguồn đối chiếu</strong>So sánh tài liệu gốc với nguồn độc lập. Khi cần đối chiếu, chọn cả hai nguồn.</div></li>
            <li><div><strong><Icon name="folder-open"/>Gắn căn cứ phù hợp</strong>Chọn nhận định, rồi tích các tài liệu đã dùng trong mục <b>Tài liệu làm căn cứ</b> của câu đó.</div></li>
          </ol>
          <aside className="field-guide-example">
            <h4 aria-label="Ví dụ đối chiếu trạng thái đơn hàng">VÍ DỤ / ĐỐI CHIẾU THÔNG TIN</h4>
            <dl>
              <div><dt><Icon name="mail"/>TIN NHẮN</dt><dd>Đơn hàng đã giao.</dd></div>
              <div><dt><Icon name="browser"/>TRA CỨU CHÍNH THỨC</dt><dd>Đơn vẫn đang vận chuyển.</dd></div>
            </dl>
            <p><strong><Icon name="cross"/>Bị bác bỏ</strong>Nếu cùng mã đơn và thời điểm, hai nguồn mâu thuẫn. Gắn cả hai để thấy chỗ không khớp.</p>
          </aside>
        </section>
        <section className="field-guide-page">
          <h3><span aria-hidden="true">02</span>Ghi nhận kết quả</h3>
          <dl className="field-guide-results">
            <div><dt><span aria-hidden="true">✓</span>Đã xác thực</dt><dd>Căn cứ xác nhận chi tiết được nêu.</dd></div>
            <div><dt><span aria-hidden="true">×</span>Bị bác bỏ</dt><dd>Căn cứ đáng tin cậy mâu thuẫn với chi tiết đó.</dd></div>
            <div><dt><span aria-hidden="true">?</span>Chưa đủ căn cứ</dt><dd>Nguồn hiện có chưa cho phép kết luận.</dd></div>
          </dl>
          <h3><span aria-hidden="true">03</span>Lưu ý kiểm chứng</h3>
          <ul>
            <li>Nhiều bài dẫn lại cùng một nguồn chỉ là một đầu mối.</li>
            <li>Tài liệu không giúp kiểm chứng câu đang xét có thể làm mất điểm căn cứ.</li>
            <li>Biết đúng thông tin cá nhân chưa chứng minh thẩm quyền.</li>
          </ul>
          <section className="field-guide-handoff">
            <h3><span aria-hidden="true">04</span>Chọn cách xử lý</h3>
            <dl className="field-guide-actions">
              <div><dt><Icon name="check"/>Chấp nhận</dt><dd>Đã xác minh và có thể thực hiện an toàn.</dd></div>
              <div><dt><Icon name="shield"/>Xác minh thêm</dt><dd>Tạm dừng khi còn thiếu thông tin.</dd></div>
              <div><dt><Icon name="cross"/>Từ chối</dt><dd>Yêu cầu sai hoặc không hợp lệ.</dd></div>
            </dl>
            <p><Icon name="document"/> Xem lại các nhận định và căn cứ, rồi chọn cách xử lý cho cả hồ sơ trước khi bấm <strong>Nộp báo cáo</strong>.</p>
          </section>
        </section>
      </div>
    </article>
  </TerminalDialog>
}
