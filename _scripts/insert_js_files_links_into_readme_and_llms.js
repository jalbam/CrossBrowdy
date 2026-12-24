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

// 3. Recursively collect valid .js files with their relative paths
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
			results.push(relativePath);
		}
	}
	return results;
}

// 4. Gather files across all included folders and sort by folder tree (files in a folder first, then its subfolders)
const jsFiles = includeDirs.flatMap(dir => getJsFiles(dir)).sort((a, b) =>
{
	const partsA = a.split('/');
	const partsB = b.split('/');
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

// 5. Build Markdown links keeping folder structure
const links = jsFiles.map(relPath =>
{
	const fileName = path.basename(relPath);
	const dirName = path.dirname(relPath);

	const idx = fileName.indexOf('CB_');
	const cleanFileName = idx !== -1 ? fileName.slice(idx) : fileName;
	const label = dirName === '.' ? cleanFileName : `${dirName}/${cleanFileName}`;

	const jsdocHtmlTarget = `${relPath.replace(/\//g, '_')}.html`;

	const linkToJs = baseUrlCode + label;
	const linkToJsInHtml = baseUrlApi + jsdocHtmlTarget;

	return `- [${label}](${linkToJsInHtml}) [\\[raw\\]](${linkToJs})`;
}).join('\n');

// 6. Update README.md and other fles:
function updateFile(fileName, headerTitle)
{
	const filePath = fileName || config.opts?.readme || "README.md";
	let fileContent = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';
	
	fileContent = fileContent.replace(/\r\n/g, '\n');

	const title = headerTitle || '# Source code files';
	const newSection = `${title}\n${links}`;

	const escapedTitle = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	const sectionRegex = new RegExp(`^${escapedTitle}[\\s\\S]*$`, 'm');

	if (sectionRegex.test(fileContent))
	{
		fileContent = fileContent.replace(sectionRegex, newSection);
	}
	else
	{
		fileContent = fileContent.trimEnd() + `\n\n\n${newSection}\n`;
	}
	
	fs.writeFileSync(filePath, fileContent, 'utf8');
}

updateFile(); // README.md
updateFile("llms-source-code.txt", "## Source code files");

