// #!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function showUsage() {
    console.log('WCBS Translation Mapper');
    console.log('Usage: node bin/wtm.js <input.json> [output.json] [options]');
    console.log('');
    console.log('Examples:');
    console.log('  node bin/wtm.js data.csv');
    console.log('  node bin/wtm.js data.csv output.json');
    console.log('');
    console.log('Options:');
    console.log('  --help                Show this help message');
}

function parseArgs() {
    const args = process.argv.slice(2);
    
    if (args.length === 0 || args.includes('--help')) {
        showUsage();
        process.exit(0);
    }

    const inputFile = args[0];
    let outputFile = null;

    for (let i = 1; i < args.length; i++) {
        if (!outputFile && !args[i].startsWith('--')) {
            outputFile = args[i];
        }
    }

    if (!outputFile) {
        outputFile = path.basename(inputFile, '.json') + '_out.json';
    }

    return { inputFile, outputFile };
}

async function mapTranslations(inputFile, outputFile) {
    return new Promise((resolve, reject) => {
        if (!fs.existsSync(inputFile)) {
            reject(new Error(`Input file not found: ${inputFile}`));
            return;
        }

        fs.readFile(inputFile, 'utf8', async (err, fileData) => {
            if (err) {
                reject(err);
                return;
            }
            let data;
            try {
                data = JSON.parse(fileData);
            } catch (parseErr) {
                reject(new Error(`Failed to parse JSON: ${parseErr.message}`));
                return;
            }

            const questionnaire = data.questionnaire;
            let translations = [];

            for (let i = 0; i < questionnaire.length; i++) {
                const questionNumber = questionnaire[i].questionNumber;
                const keyNumber = questionNumber < 10 ? `00${questionNumber}` : `0${questionNumber}`;
                const key = `mob_questionnaire-Txt_${keyNumber}`;
                const languageId = '7f3db8fc62d20aa75379aa7c007b9806'; // afrikaans
                const compositeKey = `${key}__${languageId}`;

                const questionTranslation = {
                    Key: key,
                    LanguageId: languageId,
                    CompositeKey: compositeKey,
                    Value: questionnaire[i].question,
                    $doctype: 'Translation'
                };

                translations.push(questionTranslation);
            }

            const jsonOutput = JSON.stringify(translations, null, 2)

            fs.writeFile(outputFile, jsonOutput, 'utf8', (writeErr) => {
                if (writeErr) {
                    reject(writeErr);
                    return;
                }
                resolve();
            });
        });
    });
}

async function main() {
    try {
        const { inputFile, outputFile } = parseArgs();
        await mapTranslations(inputFile, outputFile);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

if (require.main === module) {
    main();
}