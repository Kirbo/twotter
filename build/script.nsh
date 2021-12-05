!macro customInstall
  DetailPrint "Register twotter URI Handler"
  DeleteRegKey HKCR "twotter"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\TWOTTER"
  WriteRegStr HKCR "twotter" "" "URL: Twotter Handler"
  WriteRegStr HKCR "twotter" "URL Protocol" ""
  WriteRegStr HKCR "twotter\DefaultIcon" "" '"$INSTDIR\${APP_EXECUTABLE_FILENAME}"'
  WriteRegStr HKCR "twotter\shell" "" ""
  WriteRegStr HKCR "twotter\shell\Open" "" ""
  WriteRegStr HKCR "twotter\shell\Open\command" "" '"$INSTDIR\${APP_EXECUTABLE_FILENAME}" -- "%1"'
!macroend
