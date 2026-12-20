$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
[Windows.Forms.Application]::EnableVisualStyles()

$form = [Windows.Forms.Form]::new()
$form.Text = 'Update resume | Suresh Kanchamreddy'
$form.StartPosition = 'CenterScreen'
$form.FormBorderStyle = 'FixedDialog'
$form.MaximizeBox = $false
$form.MinimizeBox = $false
$form.BackColor = [Drawing.Color]::FromArgb(20,20,20)
$form.ForeColor = [Drawing.Color]::White
$form.Font = [Drawing.Font]::new('Segoe UI', 10)
$form.ClientSize = [Drawing.Size]::new(542, 342)

function New-ResumeControl($Kind, $Caption, $X, $Y, $Width, $Height) {
    $control = New-Object -TypeName "System.Windows.Forms.$Kind"
    $control.SetBounds($X, $Y, $Width, $Height)
    $control.Text = $Caption
    if ($Kind -eq 'Button') {
        $control.FlatStyle = 'Flat'
        $control.FlatAppearance.BorderColor = [Drawing.Color]::DimGray
        $control.BackColor = [Drawing.Color]::FromArgb(38,38,38)
        $control.Cursor = [Windows.Forms.Cursors]::Hand
    }
    $form.Controls.Add($control)
    return $control
}

$heading = New-ResumeControl Label 'Update your resume' 26 20 490 40
$heading.Font = [Drawing.Font]::new('Segoe UI', 18, [Drawing.FontStyle]::Bold)
$info = New-ResumeControl Label 'Choose a PDF to replace the CV on your portfolio.' 28 68 488 26
$name = New-ResumeControl Label 'No PDF selected' 28 105 488 32
$name.AutoEllipsis = $true
$name.ForeColor = [Drawing.Color]::LightGray
$choose = New-ResumeControl Button 'Choose PDF' 28 145 150 40
$preview = New-ResumeControl Button 'Preview' 190 145 128 40
$notice = New-ResumeControl Label 'Uploading makes this PDF public on GitHub and your live portfolio. Previous versions remain in Git history.' 28 205 488 55
$notice.ForeColor = [Drawing.Color]::Silver
$cancel = New-ResumeControl Button 'Cancel' 28 272 120 44
$upload = New-ResumeControl Button 'Upload && publish' 294 272 220 44
$upload.BackColor = [Drawing.Color]::White
$upload.ForeColor = [Drawing.Color]::Black
$upload.Enabled = $preview.Enabled = $false
$cancel.DialogResult = 'Cancel'
$form.CancelButton = $cancel

$picker = [Windows.Forms.OpenFileDialog]::new()
$picker.Title = 'Choose your updated resume'
$picker.Filter = 'PDF documents (*.pdf)|*.pdf'
$picker.RestoreDirectory = $true
$choose.Add_Click({
    if ($picker.ShowDialog($form) -ne 'OK') { return }
    $upload.Enabled = $preview.Enabled = $false
    try {
        $file = Get-Item -LiteralPath $picker.FileName
        if ($file.Extension -ine '.pdf' -or $file.Length -gt 100MB) {
            throw 'Choose a PDF up to 100 MB.'
        }
        $bytes = [IO.File]::ReadAllBytes($file.FullName)
        if ($bytes.Length -lt 10 -or [Text.Encoding]::ASCII.GetString($bytes,0,5) -ne '%PDF-' -or
            -not [Text.Encoding]::ASCII.GetString($bytes, [Math]::Max(0,$bytes.Length-1024), [Math]::Min(1024,$bytes.Length)).Contains('%%EOF')) {
            throw 'This file does not look like a complete PDF.'
        }
        $form.Tag = $file.FullName
        $name.Text = $file.Name
        $upload.Enabled = $preview.Enabled = $true
    } catch {
        $name.Text = $_.Exception.Message
    }
})
$preview.Add_Click({
    try { Invoke-Item -LiteralPath $form.Tag }
    catch { [void][Windows.Forms.MessageBox]::Show($form, $_.Exception.Message, 'Preview unavailable') }
})
$upload.Add_Click({ $form.DialogResult = 'OK' })
try {
    if ($form.ShowDialog() -eq 'OK') { [Console]::WriteLine($form.Tag) }
} finally {
    $picker.Dispose()
    $form.Dispose()
}
