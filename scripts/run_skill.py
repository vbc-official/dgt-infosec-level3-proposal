#!/usr/bin/env python3
"""Python runner and input validator for dgt-infosec-level3-proposal."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "087",
  "slug": "dgt-infosec-level3-proposal",
  "title": "Lập Hồ sơ đề xuất cấp độ An toàn thông tin Cấp độ 3 theo NĐ 331/2026",
  "description": "Lập Hồ sơ đề xuất cấp độ An toàn thông tin Cấp độ 3 theo Nghị định 331/2026/NĐ-CP và TCVN 11930:2017 cho các hệ thống thông tin quan trọng, sàn TMĐT lớn, cổng thanh toán hoặc hệ thống xử lý dữ liệu cá nhân quy mô lớn.",
  "category": "TMĐT, Nền tảng số & Bảo vệ Dữ liệu Cá nhân",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Thông tin chủ quản hệ thống",
      "detail": "Pháp nhân chủ quản, đơn vị vận hành trực tiếp, bộ phận chuyên trách ATTT và người chịu trách nhiệm chính."
    },
    {
      "field": "Kiến trúc hạ tầng & mạng",
      "detail": "Sơ đồ mạng logic/vật lý, danh sách máy chủ, thiết bị tường lửa, WAF, IPS/IDS, SIEM, phân vùng DMZ/Internal."
    },
    {
      "field": "Quy mô dữ liệu & người dùng",
      "detail": "Số lượng tài khoản, lưu lượng giao dịch, loại dữ liệu lưu trữ và mức độ ảnh hưởng nếu hệ thống gián đoạn."
    },
    {
      "field": "Hiện trạng quy trình & nhân sự",
      "detail": "Quy chế ATTT nội bộ, quy trình sao lưu, ứng cứu sự cố, kiểm thử xâm nhập (pentest) và chứng chỉ nhân sự."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định phạm vi hệ thống và luận chứng Cấp độ 3",
      "actions": [
        "Đánh giá hệ thống theo các tiêu chí của NĐ 331/2026/NĐ-CP (tính chất thông tin, quy mô người dùng, mức độ tác động xã hội/kinh tế).",
        "Xác định ranh giới hệ thống thông tin Cấp độ 3 (phân tách với hệ thống văn phòng nội bộ nếu cần)."
      ]
    },
    {
      "stepTitle": "Đánh giá khoảng cách (Gap Analysis) theo TCVN 11930:2017",
      "actions": [
        "Đối chiếu hiện trạng với bộ yêu cầu bảo đảm ATTT Cấp độ 3: Bảo vệ mạng, Bảo vệ máy chủ/ứng dụng, Bảo vệ dữ liệu và Quản lý vận hành.",
        "Lập danh sách các hạng mục chưa đạt (ví dụ: thiếu giám sát tập trung SIEM/SOC, chưa có xác thực đa yếu tố cho quản trị, thiếu pentest định kỳ)."
      ]
    },
    {
      "stepTitle": "Lập Thuyết minh Hồ sơ đề xuất cấp độ và Phương án bảo đảm",
      "actions": [
        "Soạn Tờ trình và Thuyết minh Hồ sơ đề xuất cấp độ theo đúng mẫu biểu của NĐ 331/2026/NĐ-CP.",
        "Xây dựng Phương án bảo đảm ATTT chi tiết (kèm lộ trình đầu tư thiết bị/giải pháp kỹ thuật để lấp đầy các điểm chưa đạt)."
      ]
    },
    {
      "stepTitle": "Nộp hồ sơ thẩm định và hoàn thiện theo ý kiến cơ quan chuyên môn",
      "actions": [
        "Gửi hồ sơ tới cơ quan có thẩm quyền thẩm định theo phân cấp của NĐ 331/2026/NĐ-CP.",
        "Giải trình kỹ thuật, bổ sung sơ đồ mạng hoặc quy trình vận hành theo văn bản góp ý thẩm định."
      ]
    },
    {
      "stepTitle": "Triển khai phương án đã duyệt và kiểm tra đánh giá định kỳ",
      "actions": [
        "Thực hiện đầy đủ phương án bảo đảm ATTT Cấp độ 3 trong thời hạn quy định sau khi có Quyết định phê duyệt.",
        "Tổ chức kiểm tra, đánh giá ATTT và diễn tập ứng cứu sự cố tối thiểu 01 lần/năm đối với hệ thống Cấp độ 3."
      ]
    }
  ],
  "rules": [
    "Nguyên tắc phân cấp Cấp độ 3: Hệ thống phục vụ đông đảo người dùng, xử lý dữ liệu cá nhân nhạy cảm quy mô lớn hoặc gây gián đoạn diện rộng khi gặp sự cố.",
    "Chu kỳ kiểm tra bắt buộc: Hệ thống Cấp độ 3 phải được kiểm tra, đánh giá an toàn thông tin định kỳ tối thiểu 1 lần/năm và đánh giá đột xuất khi thay đổi kiến trúc lớn.",
    "Nguyên tắc phòng vệ nhiều lớp: Phải có phân vùng mạng rõ ràng (DMZ, App, DB, Management) và giám sát nhật ký tập trung."
  ],
  "pitfalls": [
    "Sơ đồ mạng trong hồ sơ không khớp với thực tế triển khai trên Cloud hoặc thiếu phân vùng quản trị riêng biệt.",
    "Đề xuất cấp độ 3 nhưng phương án kỹ thuật lại thiếu các thành phần bắt buộc như giám sát ATTT 24/7, sao lưu ngoại tuyến (offline/immutable backup) và kiểm thử xâm nhập.",
    "Chỉ lập hồ sơ trên giấy để đối phó mà không triển khai thực tế, dẫn đến không qua được bước hậu kiểm."
  ],
  "checklist": [
    "Tờ trình và Thuyết minh Hồ sơ đề xuất cấp độ ATTT Cấp độ 3 chuẩn NĐ 331/2026/NĐ-CP.",
    "Bảng đánh giá Gap Analysis đối chiếu đầy đủ các tiêu chí của TCVN 11930:2017 cho Cấp độ 3.",
    "Phương án bảo đảm ATTT (kỹ thuật + quản lý) và Sơ đồ kiến trúc mạng bảo mật.",
    "Lộ trình triển khai, báo cáo Pentest và kế hoạch đánh giá định kỳ hằng năm."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
