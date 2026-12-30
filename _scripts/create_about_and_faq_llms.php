<?php
	define('CROSSBROWDY_WEB', 'YES');
	define("AVOID_OUTPUT", TRUE);

	include_once "crossbrowdy.com/_config.php";
	include_once "crossbrowdy.com/_config_about.php";
	include "detect_version.php";

	$baseURL = rtrim($projectURLDefault, '/') . '/';

	$category = "basic_tutorial";
	$title = "# CrossBrowdy - About and FAQ";
	$description = "About CrossBrowdy and FAQ (Frequently Asked Questions).";
	$description .= " Part of the [CrossBrowdy " . $version . " main LLMS index](" . $baseURL . "llms.txt) file.";

	$language = "EN";
	

	function htmlToMarkdown($html, $baseURL)
	{
		$text = html_entity_decode($html, ENT_QUOTES | ENT_HTML5, 'UTF-8');

		$dom = new DOMDocument();
		libxml_use_internal_errors(true);
		$dom->loadHTML('<?xml encoding="utf-8" ?><div>' . $text . '</div>', LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD);
		libxml_clear_errors();

		$links = $dom->getElementsByTagName('a');
		while ($links->length > 0)
		{
			$link = $links->item(0);
			$url = trim($link->getAttribute('href'));
			$label = trim($link->textContent);

			if (strpos($url, 'http') !== 0 && strpos($url, '#') !== 0)
			{
				$url = $baseURL . ltrim($url, '/');
			}

			$mdLink = $dom->createTextNode("[" . $label . "](" . $url . ")");
			$link->parentNode->replaceChild($mdLink, $link);
		}

		foreach (array('i', 'em') as $tag)
		{
			$nodes = $dom->getElementsByTagName($tag);
			while ($nodes->length > 0)
			{
				$node = $nodes->item(0);
				$mdText = $dom->createTextNode("*" . trim($node->textContent) . "*");
				$node->parentNode->replaceChild($mdText, $node);
			}
		}

		foreach (array('b', 'strong') as $tag)
		{
			$nodes = $dom->getElementsByTagName($tag);
			while ($nodes->length > 0)
			{
				$node = $nodes->item(0);
				$mdText = $dom->createTextNode("**" . trim($node->textContent) . "**");
				$node->parentNode->replaceChild($mdText, $node);
			}
		}

		$text = $dom->saveHTML();
		$text = preg_replace('/<\/p>/i', "\n\n", $text);
		$text = preg_replace('/<br\s*\/?>/i', "\n", $text);
		$text = strip_tags($text);
		$text = html_entity_decode($text, ENT_QUOTES | ENT_HTML5, 'UTF-8');

		$lines = explode("\n", $text);
		$lines = array_map('trim', $lines);
		$text = implode("\n", $lines);
		$text = preg_replace("/\n{3,}/", "\n\n", $text);

		return trim($text);
	}


	$questionsAndAnswers = "";

	if (!empty($FAQ[$language]) && is_array($FAQ[$language]))
	{
		foreach ($FAQ[$language] as $questionAndAnswer)
		{
			$cleanQuestion = htmlToMarkdown($questionAndAnswer["question"], $baseURL);
			$cleanAnswer = htmlToMarkdown($questionAndAnswer["answer"], $baseURL);

			$questionsAndAnswers .= "\n\n\n## " . $cleanQuestion;
			$questionsAndAnswers .= "\n\n" . $cleanAnswer;
		}
	}

	$content = $title . "\n\n" . $description . $questionsAndAnswers;

	echo $content;
