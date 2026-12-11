; SPDX-License-Identifier: MPL-2.0
Unicode true
!include "MUI2.nsh"
!include "LogicLib.nsh"
!include "x64.nsh"
!include "WinVer.nsh"
Name "Nova"
OutFile "Nova-Setup-x64.exe"
InstallDir "$LOCALAPPDATA\Programs\Nova"
RequestExecutionLevel user
SetCompressor /SOLID lzma
BrandingText "Created by Onyz Studio"
VIProductVersion "1.0.0.0"
VIAddVersionKey "ProductName" "Nova"
VIAddVersionKey "FileDescription" "Nova Offline Setup"
VIAddVersionKey "CompanyName" "Onyz Studio"
VIAddVersionKey "FileVersion" "1.0.0.0"
!define MUI_ICON "nova.ico"
!define MUI_WELCOMEFINISHPAGE_BITMAP "welcome.bmp"
!define MUI_WELCOMEPAGE_TITLE "Welcome to Nova"
!define MUI_WELCOMEPAGE_TEXT "Install Nova for your Windows account. The browser is included and no download is required.$\r$\n$\r$\nCreated by Onyz Studio"
!define MUI_FINISHPAGE_RUN "$INSTDIR\app\nova.exe"
!define MUI_FINISHPAGE_RUN_NOTCHECKED
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"

Function .onInit
  ${IfNot} ${RunningX64}
  ${OrIfNot} ${AtLeastWin10}
    MessageBox MB_ICONSTOP "Nova requires 64-bit Windows 10 or later."
    SetErrorLevel 1
    Abort
  ${EndIf}
FunctionEnd

Section "Nova"
  IfFileExists "$INSTDIR\Uninstall.exe" 0 install
    MessageBox MB_ICONSTOP|MB_OK "Uninstall the existing Nova version before installing this build. Your browsing profile will be kept." /SD IDOK
    SetErrorLevel 1
    Abort
  install:
  SetOutPath "$INSTDIR\app"
  File /r "${NOVA_PAYLOAD}\*"
  SetOutPath "$INSTDIR"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$SMPROGRAMS\Nova.lnk" "$INSTDIR\app\nova.exe"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\OnyzNova" "DisplayName" "Nova"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\OnyzNova" "Publisher" "Onyz Studio"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\OnyzNova" "UninstallString" '$\"$INSTDIR\Uninstall.exe$\"'
SectionEnd

Section "Uninstall"
  Delete "$SMPROGRAMS\Nova.lnk"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\OnyzNova"
  RMDir /r "$INSTDIR\app"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
SectionEnd
