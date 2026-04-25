const fs = require('fs');

function checkTags(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const templateMatch = content.match(/<template>([\s\S]*)<\/template>/);
    if (!templateMatch) {
        console.log("No template found in " + filePath);
        return;
    }
    const template = templateMatch[1];
    const stack = [];
    const regex = /<\/?([a-zA-Z0-9-]+)(\s+[^>]*)?\/?>/g;
    let match;

    console.log("Checking " + filePath);
    while ((match = regex.exec(template)) !== null) {
        let fullTag = match[0];
        let tagName = match[1];
        let isClosing = fullTag.startsWith('</');
        let isSelfClosing = fullTag.endsWith('/>') || ['img', 'br', 'hr', 'input', 'link', 'meta'].includes(tagName.toLowerCase());

        if (isClosing) {
            if (stack.length === 0) {
                console.error(`Error: Extra closing tag </${tagName}> found at pos ${match.index}`);
            } else {
                let last = stack.pop();
                if (last.name !== tagName) {
                    console.error(`Error: Tag mismatch. Expected </${last.name}> (from pos ${last.pos}) but found </${tagName}> at pos ${match.index}`);
                }
            }
        } else if (!isSelfClosing) {
            stack.push({ name: tagName, pos: match.index });
        }
    }

    if (stack.length > 0) {
        stack.forEach(tag => {
            console.error(`Error: Unclosed tag <${tag.name}> opened at pos ${tag.pos}`);
        });
    } else {
        console.log("All tags are balanced!");
    }
}

const args = process.argv.slice(2);
args.forEach(file => checkTags(file));
