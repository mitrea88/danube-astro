Get-Content foldere.txt |
ForEach-Object {
  $name = $_ -replace '"',''
  if ($name.Trim() -ne "") {
    New-Item -ItemType Directory -Name $name -Force
  }
}
