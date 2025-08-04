// #!/usr/bin/env node

import { basename } from 'path';
import { mapTranslations } from '../mappers/translation-mapper.js';
import { mapQuestions } from '../mappers/question-mapper.js';

function showUsage() {
  console.log('WCBS JSON Mapper');
  console.log('Usage: node bin/wjm.js <action> <input.json> [output.json] [options]');
  console.log('');
  console.log('Examples:');
  console.log('  node bin/wjm.js translation data.csv');
  console.log('  node bin/wjm.js translation data.csv output.json');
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

  const action = args[0]
  const inputFile = args[1];
  let outputFile = null;

  for (let i = 2; i < args.length; i++) {
    if (!outputFile && !args[i].startsWith('--')) {
      outputFile = args[i];
    }
  }

  if (!outputFile) {
    outputFile = basename(inputFile, '.json') + '_out.json';
  }

  return {
    action,
    inputFile,
    outputFile
  };
}

async function main() {
  try {
    const {
      action,
      inputFile,
      outputFile
    } = parseArgs();

    switch (action) {
      case 'translation':
        await mapTranslations(inputFile, outputFile);
        break;
      case 'question':
        await mapQuestions(inputFile, outputFile);
        break;
    }

  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();