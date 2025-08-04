// #!/usr/bin/env node

import couch from '../src/couch-client.js';

function showUsage() {
  console.log('Couch Bulk Delete');
  console.log('Usage: node bin/cbd.js <designDoc> <view> [options]');
  console.log('');
  console.log('Examples:');
  console.log('  node bin/cbd.js car get-all');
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

  const designDoc = args[0];
  const view = args[1]

  return { designDoc, view };
}

async function main() {
  try {
    const { designDoc, view } = parseArgs();
    await deleteByDoctype(designDoc, view);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

async function deleteByDoctype(designDoc, view) {
  try {
    const viewResult = await couch.view(designDoc, view, {
      include_docs: false
    });

    console.log(`Found ${viewResult.rows.length} documents to delete`);

    const docsToDelete = viewResult.rows.map(row => ({
      _id: row.key, 
      _rev: row.value._rev,
      _deleted: true
    }));

    if (docsToDelete.length > 0) {
      const deleteResult = await couch.bulk({ docs: docsToDelete });
      console.log(`Deleted ${docsToDelete.length} documents`);
      
      const failures = deleteResult.filter(result => !result.ok);
      if (failures.length > 0) {
        console.log(`${failures.length} documents failed to delete:`, failures);
      } else {
        console.log('All documents deleted successfully!');
      }
      
      return deleteResult;
    } else {
      console.log('No documents found to delete');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

main();