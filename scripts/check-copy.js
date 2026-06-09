import { execSync } from 'child_process';

const FORBIDDEN_STRINGS = ['Lorem Ipsum', 'TODO', 'FIXME'];
// ripgrep respects .gitignore by default.
// We can use -g to exclude specific patterns if needed.

let foundForbidden = false;

FORBIDDEN_STRINGS.forEach(str => {
  try {
    // -i for case-insensitive, -l to just list filenames
    const output = execSync(`rg -i "${str}" . -g "!scripts/**" -g "!node_modules/**" -g "!.git/**"`).toString();
    if (output) {
      console.error(`Forbidden string "${str}" found in files:\n${output}`);
      foundForbidden = true;
    }
  } catch (e) {
    // rg returns exit code 1 if no matches found
  }
});

if (foundForbidden) {
  process.exit(1);
} else {
  console.log('No forbidden strings found.');
}
