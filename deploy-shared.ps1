# PowerShell 7. Build runs asynchronously. Rehearse migrations and back up before deploy.
param(
    [Parameter(Mandatory)][ValidateSet('build','status','deploy','rollback')][string]$Action,
    [string]$Image,
    [string]$Asset = 'L4qVSrmvQqjNtHim'
)
$ErrorActionPreference = 'Stop'
function Invoke-SharedHost([string]$Command) {
    $result = $Command | termark exec $Asset --stdin | ConvertFrom-Json
    if ($LASTEXITCODE -ne 0 -or $null -eq $result) { throw 'Termark failed' }
    Write-Output $result.output
    if ($result.exitCode -ne 0) { throw "Remote exit $($result.exitCode)" }
}
$active = '/api-work/new-api-container'
if ($Action -eq 'status') {
    Invoke-SharedHost "cd $active && bash deploy-shared.sh status"
    return
}
if ($Action -ne 'build') {
    if ($Image -cnotmatch '^new-api(-pro)?:[0-9a-f]{40}$') { throw 'Specify -Image name:full-commit-sha' }
    Invoke-SharedHost "cd $active && bash deploy-shared.sh $Action $Image"
    return
}
$sha = git -C $PSScriptRoot rev-parse --verify HEAD
if ($LASTEXITCODE -ne 0 -or $sha -cnotmatch '^[0-9a-f]{40}$') { throw 'Cannot identify commit' }
$dir = "/api-work/release-$sha"
$archive = Join-Path ([IO.Path]::GetTempPath()) "new-api-$([guid]::NewGuid()).tgz"
try {
    git -C $PSScriptRoot -c core.autocrlf=false archive --format=tar.gz -o $archive $sha
    if ($LASTEXITCODE -ne 0) { throw 'Archive failed' }
    $digest = (Get-FileHash $archive -Algorithm SHA256).Hash.ToLowerInvariant()
    Invoke-SharedHost "mkdir -m 711 $dir"
    $transfer = termark upload $Asset $archive "$dir/source.tgz" | ConvertFrom-Json
    if ($LASTEXITCODE -ne 0 -or $transfer.status -ne 'completed') { throw 'Upload failed' }
    Invoke-SharedHost @"
set -e
cd $dir
echo '$digest  source.tgz' | sha256sum -c -
gzip -dc source.tgz > source.tar
tar xf source.tar deploy-shared.sh docker-compose.shared.yml
bash -n deploy-shared.sh
systemd-run --unit=new-api-build-$sha -p WorkingDirectory=$dir -p CPUQuota=110% -p Nice=15 -p MemoryMax=3900M -p StandardOutput=file:$dir/build.log -p StandardError=inherit --setenv=NEW_API_REGISTRY_MIRROR=docker.1ms.run --setenv=APT_MIRROR=mirrors.tuna.tsinghua.edu.cn bash deploy-shared.sh build $sha
"@
    Write-Output "Build submitted. Check $dir/build.log and verify new-api:$sha before deploying."
} finally {
    if (Test-Path -LiteralPath $archive) { Remove-Item -LiteralPath $archive }
}
