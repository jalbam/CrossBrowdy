<?php
	define("AVOID_OUTPUT", TRUE);
	include "detect_version.php";

	function updateLlmsVersion($filePath, $version)
	{
		if (file_exists($filePath))
		{
			$codeToReplace = file_get_contents($filePath);

			$patterns =
				Array
				(
					'/(Part of the \[CrossBrowdy)(?:\s+[0-9]+(?:\.[0-9]+)*)?(\s+main LLMS index\]\([^)]+\)\s+file)/i',
					'/(Current CrossBrowdy version is)(?:\s+[0-9]+(?:\.[0-9]+)*)?(\.)/i'
				);
			$replacements =
				Array
				(
					'${1} ' . $version . '${2}',
					'${1} ' . $version . '${2}'
				);

			$codeToReplace = preg_replace($patterns, $replacements, $codeToReplace);

			return file_put_contents($filePath, $codeToReplace) !== false;
		}
	}

	updateLlmsVersion("llms.txt", $version);
	updateLlmsVersion("llms-source-code.txt", $version);
	updateLlmsVersion("llms-source-code-full.txt", $version);