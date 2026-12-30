<?php
	define('CROSSBROWDY_WEB', 'YES');
	define("AVOID_OUTPUT", TRUE);
	
	include_once "crossbrowdy.com/_config_examples.php";
	include_once "crossbrowdy.com/_config_basic_tutorial.php";
	include_once "crossbrowdy.com/_config.php";
	include "detect_version.php";

	$language = "EN";
	$pathToFilesAfterDomain = "_html/_doc/" . $category . "/" . $language . "/";
	$linkToFiles = $projectURLDefault . $category . "/";
	$pathToFiles = "crossbrowdy.com/" . $pathToFilesAfterDomain;
	
	$description .= " Part of the [CrossBrowdy " . $version . " main LLMS index](https://crossbrowdy.com/llms.txt) file.";
	
	$includeCode = $argc > 1 && strtolower($argv[1]) === "include_code" && strtolower($category) === "examples" ? TRUE : FALSE;
	
	if ($includeCode) { $description .= " Includes all the examples with full source code inline."; }
	
	//Shows the content of the files with the given extension (avoiding non desired files):
	function getFilesByExtension($filesExtension = "js", $files, $filesToAvoid = Array())
	{
		global $linkToFile, $includeCode, $dirPath;
		
		$output = "";
		
		$filesExtension = str_replace(".", "", $filesExtension);
		foreach ($files as $file)
		{
			if (array_search($file, $filesToAvoid) !== FALSE) { continue; }
			if ($file === "." || $file === "..") { continue; }
			
			$fileExtension = explode(".", $file);
			if (sizeof($fileExtension) === 1) { continue; }
			$fileExtension = $fileExtension[sizeof($fileExtension)-1];
			if ($fileExtension === $filesExtension)
			{
				$output .= "\n- [" . $file . "](" . $linkToFile . $file . ")";
				if ($includeCode)
				{
					$codeLanguage = strtolower($filesExtension) === "js" ? "javascript" : strtolower($filesExtension);
					$fileContent = trim(str_replace(["\r\n", "\r"], "\n", file_get_contents($dirPath . $file)));
					$output .= "\n```" . $codeLanguage . "\n" .  $fileContent . "\n```\n"; 
				}
			}
		}
		
		return $output;
	}

	
	//Shows all files:
	function getFilesAll($subcategory, $topic)
	{
		global $pathToFiles, $pathToFilesAfterDomain, $linkToFiles, $dirPath, $category, $language, $projectURLDefault, $linkToFile;
		
		$dirPath = $pathToFiles . $subcategory . "/" . $topic . "_files/";
		
		$output = "";
		
		if (file_exists($dirPath))
		{
			$linkToFile = $projectURLDefault . $pathToFilesAfterDomain .  $subcategory . "/" . $topic . "_files/";
			
			$files = scandir($dirPath);
			
			$output .= getFilesByExtension("html", $files);

			$output .= getFilesByExtension("css", $files);

			$output .= getFilesByExtension("js", $files);
		}
		
		return $output;
	}

	
	//Outputs all file links:
	function outputLinks()
	{
		global $title, $description, $category, $examples, $basicTutorial, $language, $linkToFiles;

		$links = "# " . $title . "\n\n";
		$links .= "> " . $description;
		$linkLoop = "";
		
		$arrayToLoop = strtolower($category) === "examples" ? $examples : $basicTutorial;
		
		foreach ($arrayToLoop as $subcategory => $subcategoryArray)
		{
			$links .= "\n\n\n## " . $subcategoryArray["subcategory"][$language];
			foreach ($subcategoryArray["topics"] as $topic => $topicsArray)
			{
				$linkLoop = $linkToFiles . $subcategory . "/" . $topic . "/";
				$files = getFilesAll($subcategory, $topic);
				$bulletOrTopic = trim($files) === "" ? "-" : "\n###";
				$links .= "\n" . $bulletOrTopic . " [" . $topicsArray[$language] . "](" . $linkLoop . ")";
				$links .= $files;
			}
		}

		echo $links;
	}
	

	outputLinks();