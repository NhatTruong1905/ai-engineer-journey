import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';
export const metadata = { title: 'Bắt đầu Stage 1 | AI Engineer Journey' };
export default function GuidePage() {
  return (
    <main className="guide" lang="vi">
      <Link href="/">← Về dashboard</Link>
      <ThemeToggle />
      <div className="eyebrow" style={{ marginTop: 35 }}>
        HƯỚNG DẪN HỌC · STAGE 1
      </div>
      <h1>Bắt đầu từ một chương trình Python nhỏ.</h1>
      <p>
        Mục tiêu Stage 1 trong khoảng tuần 1–4: tự xây, chạy và giải thích một REST API quản lý
        topic học có CRUD, validation và test. Thời gian là gợi ý; bạn tự quyết định nhịp học và
        trạng thái hoàn thành.
      </p>
      <h2>Buổi đầu tiên: 90–120 phút</h2>
      <ol>
        <li>
          Kiểm tra Python bằng <code>python --version</code>. Nếu máy dùng Python launcher, thay{' '}
          <code>python</code> bằng <code>py</code>.
        </li>
        <li>Tạo thư mục bài tập riêng và virtual environment theo lệnh dưới đây.</li>
        <li>
          Đọc phần giới thiệu và collections trong{' '}
          <a href="https://docs.python.org/3/tutorial/" target="_blank" rel="noreferrer">
            Python tutorial chính thức
          </a>
          .
        </li>
        <li>
          Tự viết chương trình CLI lưu danh sách topic bằng list và dictionary, thêm topic bằng
          function, bắt lỗi dữ liệu đầu vào với exception.
        </li>
        <li>
          Chạy thử các trường hợp hợp lệ, tên trống và lựa chọn sai. Ghi lại điều bạn hiểu và câu
          hỏi còn vướng.
        </li>
      </ol>
      <pre tabIndex={0} role="region" aria-label="Lệnh tạo môi trường Python">
        <code>
          {
            'mkdir python-learning\ncd python-learning\npython -m venv .venv\n# PowerShell: gọi trực tiếp Python trong môi trường\n.\\.venv\\Scripts\\python.exe --version\n# macOS/Linux:\n# .venv/bin/python --version'
          }
        </code>
      </pre>
      <h2>Bài tập đầu tiên</h2>
      <p>
        Tạo <code>topics_cli.py</code> có menu: thêm topic, liệt kê topic, tìm theo từ khóa và
        thoát. Mỗi topic có tên và mô tả. Tên phải khác rỗng; thông báo dễ hiểu khi người dùng nhập
        sai. Bắt đầu với dữ liệu trong bộ nhớ, chưa cần API hay database.
      </p>
      <ul>
        <li>Viết ít nhất ba function tách biệt; giải thích input và output.</li>
        <li>Thực hành list, dictionary, loop, condition và exception.</li>
        <li>
          Tự kiểm tra: danh sách trống; hai topic hợp lệ; tên chỉ có khoảng trắng; tìm thấy và không
          tìm thấy.
        </li>
        <li>Thêm README ngắn cho bài tập để người khác chạy được.</li>
      </ul>
      <h2>Ghi nhận buổi học</h2>
      <p>
        Trong Roadmap, mở topic Python đầu tiên và tự chọn In Progress khi bắt đầu. Sau buổi học,
        tạo Note nêu điều hiểu được, link bài tập và trường hợp đã kiểm tra. Log study session với
        số phút thực tế. Chỉ chọn Completed khi bạn có thể giải thích và thực hiện các tiêu chí của
        topic; hoàn thành một buổi chưa có nghĩa là hoàn thành toàn bộ topic.
      </p>
      <h2>Gợi ý bốn tuần</h2>
      <ol>
        <li>Tuần 1: Python cơ bản, collections, functions, modules, exceptions; CLI đầu tiên.</li>
        <li>
          Tuần 2: OOP, type hints, dependency management; Git branch/PR; terminal và environment
          variables.
        </li>
        <li>Tuần 3: SQL/PostgreSQL, joins, indexes và transactions.</li>
        <li>
          Tuần 4: HTTP/JSON, FastAPI CRUD, validation và pytest; demo REST API và giải thích quyết
          định.
        </li>
      </ol>
      <p>
        Mỗi tuần dành một buổi review. Khoảng 30% thời gian đọc, 50% thực hành, 20% ghi chú và ôn
        tập. Agent có thể gợi ý, đặt câu hỏi và review bài của bạn.
      </p>
      <p style={{ marginTop: 30 }}>
        <Link href="/roadmap?topic=python-basics">Mở topic Python đầu tiên →</Link>
      </p>
    </main>
  );
}
