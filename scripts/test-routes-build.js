import { build } from 'esbuild';
import fs from 'fs';
import path from 'path';

const routesDir = 'src/routes';
const files = fs.readdirSync(routesDir).filter(f => f.endsWith('.tsx') || f.endsWith('.ts'));

async function testBuild() {
  console.log('--- Starting route compilation check ---');
  let hasError = false;

  for (const file of files) {
    const filePath = path.join(routesDir, file);
    if (fs.statSync(filePath).isDirectory()) continue;

    try {
      await build({
        entryPoints: [filePath],
        bundle: false,
        minify: false,
        sourcemap: false,
        write: false,
        format: 'esm',
        target: 'esnext',
        loader: {
          '.tsx': 'tsx',
          '.ts': 'ts',
          '.css': 'empty'
        },
        plugins: [{
            name: 'ignore-imports',
            setup(build) {
                build.onResolve({ filter: /.*/ }, args => {
                    if (args.path.startsWith('.') || args.path.startsWith('@/')) {
                        return { path: args.path, external: true };
                    }
                    return { external: true };
                });
            }
        }]
      });
      console.log(\`✅ \${file} compiled successfully\`);
    } catch (e) {
      console.error(\`❌ \${file} failed to compile:\`);
      console.error(e.message);
      hasError = true;
    }
  }

  if (hasError) {
    console.error('--- Compilation check FAILED ---');
    process.exit(1);
  } else {
    console.log('--- Compilation check PASSED ---');
  }
}

testBuild();
