@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF)
@REM Maven Wrapper Script for Windows
@REM ----------------------------------------------------------------------------
@echo off

set MAVEN_WRAPPER_JAR=.mvn\wrapper\maven-wrapper.jar
set MAVEN_WRAPPER_PROPERTIES=.mvn\wrapper\maven-wrapper.properties

set WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain

for /F "usebackq tokens=1,2 delims==" %%A in ("%MAVEN_WRAPPER_PROPERTIES%") do (
    if "%%A"=="distributionUrl" set DISTRIBUTION_URL=%%B
)

if not exist "%MAVEN_WRAPPER_JAR%" (
    echo Downloading Maven Wrapper...
    powershell -Command "Invoke-WebRequest -Uri 'https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.2.0/maven-wrapper-3.2.0.jar' -OutFile '%MAVEN_WRAPPER_JAR%'"
)

java %MAVEN_OPTS% %MAVEN_DEBUG_OPTS% -classpath %MAVEN_WRAPPER_JAR% "-Dmaven.multiModuleProjectDirectory=%CD%" %WRAPPER_LAUNCHER% %MAVEN_CONFIG% %*
