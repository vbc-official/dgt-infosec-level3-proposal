import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
