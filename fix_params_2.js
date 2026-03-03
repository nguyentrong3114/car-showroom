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
    let newContent = content.replace(/params\.id/g, 'id').replace(/params\.slug/g, 'slug');

    if (content !== newContent) {
        fs.writeFileSync(filePath, newContent, 'utf8');
        console.log(`Updated ${filePath}`);
    }
}
