import React, { useState } from "react";

interface Student {
  id: string;
  name: string;
  birth: string;
  email: string;
  status: "active" | "inactive";
}

const Bai5: React.FC = () => {
  const [students] = useState<Student[]>([
    {
      id: "SV001",
      name: "Nguyễn Văn A",
      birth: "21/12/2023",
      email: "nva@gmail.com",
      status: "active",
    },
    {
      id: "SV002",
      name: "Nguyễn Thị B",
      birth: "21/11/2022",
      email: "ntb@gmail.com",
      status: "inactive",
    },
  ]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Quản lý sinh viên</h2>

      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
        <div>
          <select>
            <option value="">Sắp xếp theo tuổi</option>
            <option value="asc">Tăng dần</option>
            <option value="desc">Giảm dần</option>
          </select>
          <input
            type="text"
            placeholder="Tìm kiếm từ khóa theo tên hoặc email"
            style={{ marginLeft: "10px", padding: "5px" }}
          />
        </div>
        <button style={{ background: "blue", color: "white", padding: "6px 12px", borderRadius: "4px" }}>
          Thêm mới sinh viên
        </button>
      </div>

      <table width="100%" border={1} cellPadding={8} style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>STT</th>
            <th>Mã sinh viên</th>
            <th>Tên sinh viên</th>
            <th>Ngày sinh</th>
            <th>Email</th>
            <th>Trạng thái</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, index) => (
            <tr key={s.id}>
              <td>{index + 1}</td>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.birth}</td>
              <td>{s.email}</td>
              <td>
                {s.status === "active" ? (
                  <span style={{ background: "#d4edda", color: "#155724", padding: "2px 6px", borderRadius: "4px" }}>
                    Đang hoạt động
                  </span>
                ) : (
                  <span style={{ background: "#f8d7da", color: "#721c24", padding: "2px 6px", borderRadius: "4px" }}>
                    Ngừng hoạt động
                  </span>
                )}
              </td>
              <td>
                <button style={{ background: "violet", marginRight: "5px" }}>Chặn</button>
                <button style={{ background: "orange", marginRight: "5px" }}>Sửa</button>
                <button style={{ background: "red", color: "white" }}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: "20px", display: "flex", justifyContent: "center" }}>
        <button>{"<"}</button>
        <button style={{ background: "blue", color: "white", margin: "0 5px" }}>1</button>
        <button style={{ margin: "0 5px" }}>2</button>
        <button style={{ margin: "0 5px" }}>3</button>
        <button style={{ margin: "0 5px" }}>4</button>
        <button>{">"}</button>
      </div>
    </div>
  );
};

export default Bai5;