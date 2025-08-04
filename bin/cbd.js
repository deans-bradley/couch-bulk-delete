// #!/usr/bin/env node

import couch from '../src/couch-client.js';

function showUsage() {
  console.log('Couch Bulk Delete');
  console.log('Usage: node bin/cbd.js <doctype> [options]');
  console.log('');
  console.log('Examples:');
  console.log('  node bin/cbd.js car');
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

  return args[0];
}

async function main() {
  try {
    const doctype = parseArgs();
    await deleteByDoctype(doctype);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

async function deleteByDoctype(doctype) {
  try {
    const result = await db.find({
      selector: { 
        "$doctype": { "$eq": doctype }
      },
      fields: ['_id', '_rev']
    });
    
    const docsToDelete = result.docs.map(doc => ({
      _id: doc._id,
      _rev: doc._rev,
      _deleted: true
    }));
    
    if (docsToDelete.length > 0) {
      const deleteResult = await db.bulk({ docs: docsToDelete });
      console.log(`Deleted ${docsToDelete.length} documents`);
      return deleteResult;
    } else {
      console.log('No documents found to delete');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

main();