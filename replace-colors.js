const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'src');

function replaceColorHelper(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    let newContent = content
        .replace(/bg-blue-/g, 'bg-rose-')
        .replace(/text-blue-/g, 'text-rose-')
        .replace(/border-blue-/g, 'border-rose-')
        .replace(/ring-blue-/g, 'ring-rose-')
        .replace(/from-blue-/g, 'from-rose-')
        .replace(/to-blue-/g, 'to-rose-')
        .replace(/hover:bg-blue-/g, 'hover:bg-rose-')
        .replace(/hover:text-blue-/g, 'hover:text-rose-')
        .replace(/focus:border-blue-/g, 'focus:border-rose-')
        .replace(/focus:ring-blue-/g, 'focus:ring-rose-')
        .replace(/peer-checked:bg-blue-/g, 'peer-checked:bg-rose-')
        .replace(/data-\[state=active\]:bg-blue-/g, 'data-[state=active]:bg-rose-');

    if (content !== newContent) {
        fs.writeFileSync(filePath, newContent, 'utf8');
        console.log(`Updated: ${filePath}`);
    }
}

function processDirectory(dir) {
    fs.readdirSync(dir).forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.lstatSync(fullPath).isDirectory()) {
            processDirectory(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            replaceColorHelper(fullPath);
        }
    });
}

processDirectory(directoryPath);
console.log('Color replacement complete.');
