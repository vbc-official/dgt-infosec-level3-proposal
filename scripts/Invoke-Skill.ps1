<#
.SYNOPSIS
PowerShell runner for standalone skill repository dgt-infosec-level3-proposal.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/dgt-infosec-level3-proposal'
)

$ErrorActionPreference = 'Stop'
$SkillId = '087'
$SkillSlug = 'dgt-infosec-level3-proposal'
$RepoUrl = 'https://github.com/vbc-official/dgt-infosec-level3-proposal.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin chủ quản hệ thống'; Detail = 'Pháp nhân chủ quản, đơn vị vận hành trực tiếp, bộ phận chuyên trách ATTT và người chịu trách nhiệm chính.' },
    @{ Field = 'Kiến trúc hạ tầng & mạng'; Detail = 'Sơ đồ mạng logic/vật lý, danh sách máy chủ, thiết bị tường lửa, WAF, IPS/IDS, SIEM, phân vùng DMZ/Internal.' },
    @{ Field = 'Quy mô dữ liệu & người dùng'; Detail = 'Số lượng tài khoản, lưu lượng giao dịch, loại dữ liệu lưu trữ và mức độ ảnh hưởng nếu hệ thống gián đoạn.' },
    @{ Field = 'Hiện trạng quy trình & nhân sự'; Detail = 'Quy chế ATTT nội bộ, quy trình sao lưu, ứng cứu sự cố, kiểm thử xâm nhập (pentest) và chứng chỉ nhân sự.' }
)
$Checklist = @(
    'Tờ trình và Thuyết minh Hồ sơ đề xuất cấp độ ATTT Cấp độ 3 chuẩn NĐ 331/2026/NĐ-CP.',
    'Bảng đánh giá Gap Analysis đối chiếu đầy đủ các tiêu chí của TCVN 11930:2017 cho Cấp độ 3.',
    'Phương án bảo đảm ATTT (kỹ thuật + quản lý) và Sơ đồ kiến trúc mạng bảo mật.',
    'Lộ trình triển khai, báo cáo Pentest và kế hoạch đánh giá định kỳ hằng năm.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Lập Hồ sơ đề xuất cấp độ An toàn thông tin Cấp độ 3 theo NĐ 331/2026'
            Category = 'TMĐT, Nền tảng số & Bảo vệ Dữ liệu Cá nhân'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
