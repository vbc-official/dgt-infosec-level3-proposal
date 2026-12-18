#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="087"
SKILL_SLUG="dgt-infosec-level3-proposal"
REPO_URL="https://github.com/vbc-official/dgt-infosec-level3-proposal.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin chủ quản hệ thống" "Pháp nhân chủ quản, đơn vị vận hành trực tiếp, bộ phận chuyên trách ATTT và người chịu trách nhiệm chính."
  printf '  - %s: %s\n' "Kiến trúc hạ tầng & mạng" "Sơ đồ mạng logic/vật lý, danh sách máy chủ, thiết bị tường lửa, WAF, IPS/IDS, SIEM, phân vùng DMZ/Internal."
  printf '  - %s: %s\n' "Quy mô dữ liệu & người dùng" "Số lượng tài khoản, lưu lượng giao dịch, loại dữ liệu lưu trữ và mức độ ảnh hưởng nếu hệ thống gián đoạn."
  printf '  - %s: %s\n' "Hiện trạng quy trình & nhân sự" "Quy chế ATTT nội bộ, quy trình sao lưu, ứng cứu sự cố, kiểm thử xâm nhập (pentest) và chứng chỉ nhân sự."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Tờ trình và Thuyết minh Hồ sơ đề xuất cấp độ ATTT Cấp độ 3 chuẩn NĐ 331/2026/NĐ-CP."
  printf '%s\n' "2. [ ] Bảng đánh giá Gap Analysis đối chiếu đầy đủ các tiêu chí của TCVN 11930:2017 cho Cấp độ 3."
  printf '%s\n' "3. [ ] Phương án bảo đảm ATTT (kỹ thuật + quản lý) và Sơ đồ kiến trúc mạng bảo mật."
  printf '%s\n' "4. [ ] Lộ trình triển khai, báo cáo Pentest và kế hoạch đánh giá định kỳ hằng năm."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
