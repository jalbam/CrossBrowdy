@echo OFF

REM Create llms-about-and-faq.txt:
echo Creating llms-about-and-faq.txt...
call php _scripts/create_about_and_faq_llms.php >llms-about-and-faq.txt

REM Add source code files links to the README.md and llms_source_code.txt:
echo Inserting links to source code files into README.md and llms-source-code.txt...
call node _scripts/insert_js_files_links_into_readme_and_llms.js

REM Add links to examples into llms-examples.txt:
echo Inserting links to examples into llms-examples.txt...
call php _scripts/insert_examples_links_into_llms.php >llms-examples.txt

REM Add source code of examples into llms-examples-full.txt:
echo Inserting source code of examples into llms-examples-full.txt...
call php _scripts/insert_examples_links_into_llms.php include_code >llms-examples-full.txt

REM Add tutorial links into llms-tutorial.txt:
echo Inserting tutorial links into llms-tutorial.txt...
call php _scripts/insert_tutorial_links_into_llms.php >llms-tutorial.txt

REM Updating LLMS files version:
echo Updating LLMS files version...
call php _scripts/update_llms_versions.php

REM Create llms-full.txt:
echo Creating llms-full.txt...
(for %%F in ("llms.txt" "llms-about-and-faq.txt" "llms-tutorial.txt" "llms-examples-full.txt" "llms-source-code-full.txt") do (
    type "%%~F"
    echo.
    echo.
	echo.
)) > "llms-full.txt"

REM Copy all LLMS files into the website directory:
echo Copying all LLMS files into the website directory...
copy /y "llms*.txt" "crossbrowdy.com/"

pause

:END
echo.
echo Batch finished