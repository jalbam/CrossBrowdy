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
			// Keep relative path with forward slashes (e.g., "Subfolder/CB_file.js")
			const relativePath = path.relative(baseDir, fullPath).split(path.sep).join('/');
			results.push(relativePath);
		}
	}
	return results;
}

// 4. Gather files across all included folders and sort by depth, then alphabetically
const jsFiles = includeDirs.flatMap(dir => getJsFiles(dir)).sort((a, b) =>
{
	const depthA = a.split('/').length;
	const depthB = b.split('/').length;

	if (depthA !== depthB)
	{
		return depthA - depthB; // Fewer subfolders first
	}
	return a.localeCompare(b, undefined, { sensitivity: 'base' }); // Case-insensitive A -> Z
});

// 5. Build Markdown links keeping folder structure
const links = jsFiles.map(relPath =>
{
	const fileName = path.basename(relPath);
	const dirName = path.dirname(relPath);

	// Trim filename from "CB_" to end, then re-attach folder path
	const idx = fileName.indexOf('CB_');
	const cleanFileName = idx !== -1 ? fileName.slice(idx) : fileName;
	const label = dirName === '.' ? cleanFileName : `${dirName}/${cleanFileName}`;

	// JSDoc flattens slashes to underscores in generated .js.html filenames
	const jsdocHtmlTarget = `${relPath.replace(/\//g, '_')}.html`;

	const linkToJs = baseUrlCode + label;
	const linkToJsInHtml = baseUrlApi + jsdocHtmlTarget;

	return "- [" + label + "](" + linkToJs + ") [\[html\]](" + linkToJsInHtml + ")";
}).join('\n');

// 6. Update README.md
const readmePath = config.opts?.readme || './README.md';
let readme = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, 'utf8') : '# Source code\n';
const sectionHeader = '\n\n## Source files';
const newSection = `${sectionHeader}\n${links}`;

if (readme.includes(sectionHeader))
{
	readme = readme.replace(new RegExp(`${sectionHeader}[\\s\\S]*$`), newSection);
}
else
{
	readme += `\n${newSection}`;
}

fs.writeFileSync(readmePath, readme);
