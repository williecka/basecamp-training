$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Speech
Set-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
$voiceEntries=Get-Content '.cache/voice-work/manifest.json' -Raw -Encoding utf8 | ConvertFrom-Json
$voiceNames=@{hanhan='Microsoft Hanhan';yating='Microsoft Yating';zhiwei='Microsoft Zhiwei'}
$synth=New-Object System.Speech.Synthesis.SpeechSynthesizer
$synth.Rate=0
$format=New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(16000,[System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen,[System.Speech.AudioFormat.AudioChannel]::Mono)
foreach($id in @('hanhan','yating','zhiwei')){
 $synth.SelectVoice($voiceNames[$id]);$folder=Join-Path '.cache/voice-work' $id;New-Item -ItemType Directory -Path $folder -Force | Out-Null
 $index=0
 foreach($entry in $voiceEntries.PSObject.Properties){$path=Join-Path $folder ($index.ToString()+'.wav');$synth.SetOutputToWaveFile($path,$format);$synth.Speak([string]$entry.Value);$synth.SetOutputToNull();$index++}
 Write-Output ($id+': '+$index+' phrases rendered')
}
$synth.Dispose()
