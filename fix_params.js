const fs = require('fs');
const path = require('path');

const cwd = process.cwd();
const targetDir = path.join(cwd, 'src', 'app', 'api');

function getRouteFiles(dir, files = []) {
    if (!fs.existsSync(dir)) return files;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            getRouteFiles(fullPath, files);
        } else if (entry.name === 'route.ts' && dir.match(/\[[^\]]+\]$/)) {
            files.push(fullPath);
        }
    }
    return files;
}

const routeFiles = getRouteFiles(targetDir);

for (const filePath of routeFiles) {
    let content = fs.readFileSync(filePath, 'utf8');
    let changed = false;

    const regex = /export async function (GET|POST|PUT|DELETE)\(req:?\s*NextRequest,\s*\{\s*params\s*\}\s*:\s*\{\s*params\s*:\s*\{\s*([a-zA-Z0-9_]+)\s*:\s*string\s*\}\s*\}\)\s*\{/g;

    let newContent = content.replace(regex, (match, method, paramName) => {
        changed = true;
        return `export async function ${method}(req: NextRequest, { params }: { params: Promise<{ ${paramName}: string }> }) {\n    const { ${paramName} } = await params;`;
    });

    if (changed) {
        fs.writeFileSync(filePath, newContent, 'utf8');
        console.log(`Updated ${filePath}`);
    }
}
