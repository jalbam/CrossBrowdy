const fs = require('fs');
const path = require('path');

const baseUrlCode = "https://crossbrowdy.com/CrossBrowdy/";
const baseUrlApi = "https://crossbrowdy.com/_html/_doc/api/";

// 1. Load documentation_jsdoc_conf.json configuration
const config = JSON.parse(fs.readFileSync('./documentation_jsdoc_conf.json', 'utf8'));
const includeDirs = config.source?.include || ['CrossBrowdy'];
const excludePaths = (config.source?.exclude || []).map(p => path.resolve(p));
const excludeRegex = config.source?.excludePattern
	? new RegExp(config.source.excludePattern)
	: null;

// 2. Helper to check if a file or folder is excluded
function isExcluded(fullPath)
{
	const resolved = path.resolve(fullPath);
	if (excludePaths.some(ex => resolved === ex || resolved.startsWith(ex + path.sep)))
	{
		return true;
	}
	if (excludeRegex && excludeRegex.test(fullPath))
	{
		return true;
	}
	return false;
}

// 3. Recursively collect valid .js files with their relative and full paths
function getJsFiles(dir, baseDir = dir)
{
	let results = [];
	if (isExcluded(dir) || !fs.existsSync(dir))
	{
		return results;
	}

	for (const entry of fs.readdirSync(dir, { withFileTypes: true }))
	{
		const fullPath = path.join(dir, entry.name);
		if (isExcluded(fullPath))
		{
			continue;
		}

		if (entry.isDirectory())
		{
			results = results.concat(getJsFiles(fullPath, baseDir));
		}
		else if (entry.isFile() && entry.name.endsWith('.js'))
		{
			const relativePath = path.relative(baseDir, fullPath).split(path.sep).join('/');
			results.push({ relativePath, fullPath });
		}
	}
	return results;
}

// 4. Gather files across all included folders and sort by folder tree (files in a folder first, then its subfolders)
const jsFiles = includeDirs.flatMap(dir => getJsFiles(dir)).sort((a, b) =>
{
	const partsA = a.relativePath.split('/');
	const partsB = b.relativePath.split('/');
	const minLen = Math.min(partsA.length, partsB.length);

	for (let i = 0; i < minLen; i++)
	{
		const isFileA = (i === partsA.length - 1);
		const isFileB = (i === partsB.length - 1);

		if (isFileA !== isFileB)
		{
			return isFileA ? -1 : 1;
		}

		const cmp = partsA[i].localeCompare(partsB[i], undefined, { sensitivity: 'base' });
		if (cmp !== 0)
		{
			return cmp;
		}
	}

	return partsA.length - partsB.length;
});

// 5. Build Markdown links (and optionally source code blocks) keeping folder structure
function buildSectionBody(includeSource)
{
	return jsFiles.map(({ relativePath, fullPath }) =>
	{
		const fileName = path.basename(relativePath);
		const dirName = path.dirname(relativePath);

		const idx = fileName.indexOf('CB_');
		const cleanFileName = idx !== -1 ? fileName.slice(idx) : fileName;
		const label = dirName === '.' ? cleanFileName : `${dirName}/${cleanFileName}`;

		const jsdocHtmlTarget = `${relativePath.replace(/\//g, '_')}.html`;

		const linkToJs = baseUrlCode + label;
		const linkToJsInHtml = baseUrlApi + jsdocHtmlTarget;

		let entry = `- [${label}](${linkToJsInHtml}) [\\[raw\\]](${linkToJs})`;

		if (includeSource)
		{
			const sourceCode = fs.readFileSync(fullPath, 'utf8').replace(/\r\n/g, '\n').trim();
			entry += `\n\`\`\`javascript\n${sourceCode}\n\`\`\`\n`;
		}

		return entry;
	}).join(includeSource ? '\n\n' : '\n');
}

// 6. Update README.md and other files:
function updateFile(fileName, headerTitle, includeSource = false)
{
	const filePath = fileName || config.opts?.readme || "README.md";
	let fileContent = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';

	fileContent = fileContent.replace(/\r\n/g, '\n');

	const title = headerTitle || '# Source code files';
	const body = buildSectionBody(includeSource);
	const newSection = `${title}\n${body}`;

	const escapedTitle = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const sectionRegex = new RegExp(`^${escapedTitle}[\\s\\S]*$`, 'm');

	// Use a replacer function so '$' patterns inside JS source code (like $&, $', $`) are never interpreted by String.prototype.replace
	if (sectionRegex.test(fileContent))
	{
		fileContent = fileContent.replace(sectionRegex, () => newSection);
	}
	else
	{
		fileContent = fileContent.trimEnd() + `\n\n\n${newSection}\n`;
	}

	fs.writeFileSync(filePath, fileContent, 'utf8');
}

updateFile(); // README.md
updateFile("llms-source-code.txt", "## Source code files");
updateFile("llms-source-code-full.txt", "## Source code files", true);
