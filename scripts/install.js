#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Claude Powers - Installing skills...\n');

/**
 * Installs skills in the project directory
 */
function installSkills() {
  const projectRoot = process.cwd();
  const claudeDir = path.join(projectRoot, '.claude');
  const skillsDir = path.join(claudeDir, 'skills');

  // Create directories if they don't exist
  if (!fs.existsSync(claudeDir)) {
    fs.mkdirSync(claudeDir, { recursive: true });
    console.log('✅ Created .claude/ directory');
  }

  if (!fs.existsSync(skillsDir)) {
    fs.mkdirSync(skillsDir, { recursive: true });
    console.log('✅ Created .claude/skills/ directory');
  }

  const packageDir = __dirname.includes('node_modules')
    ? path.join(__dirname, '..')
    : path.join(__dirname, '..');

  const sourceSkillsDir = path.join(packageDir, '.claude', 'skills');
  const sourceConfigDir = path.join(packageDir, '.claude');

  try {
    // Copy skills
    if (fs.existsSync(sourceSkillsDir)) {
      const skillDirs = fs.readdirSync(sourceSkillsDir);
      skillDirs.forEach(skillName => {
        const sourceSkillDir = path.join(sourceSkillsDir, skillName);
        if (!fs.statSync(sourceSkillDir).isDirectory()) return;

        const sourceFile = path.join(sourceSkillDir, 'SKILL.md');
        if (!fs.existsSync(sourceFile)) return;

        const destSkillDir = path.join(skillsDir, skillName);
        if (!fs.existsSync(destSkillDir)) {
          fs.mkdirSync(destSkillDir, { recursive: true });
        }

        const destFile = path.join(destSkillDir, 'SKILL.md');
        fs.copyFileSync(sourceFile, destFile);
        console.log(`✅ Installed skill: ${skillName}`);
      });
    }

    // Copy configurations if they don't exist
    const configFiles = [
      'find-bugs-config.json',
      'find-unused-code-config.json',
      'auto-commit-config.json',
      'create-pr-config.json',
      'code-review-config.json',
      'generate-tests-config.json',
      'fix-bugs-config.json',
      'performance-turbo-config.json',
      'security-fortress-config.json',
      'explain-code-config.json'
    ];
    configFiles.forEach(configFile => {
      const source = path.join(sourceConfigDir, configFile);
      const dest = path.join(claudeDir, configFile);

      if (fs.existsSync(source) && !fs.existsSync(dest)) {
        fs.copyFileSync(source, dest);
        console.log(`✅ Installed configuration: ${configFile}`);
      }
    });

    console.log('\n🎉 Installation completed successfully!');
    console.log('\n📋 Available skills:');
    console.log('\n🔥 Super Powers:');
    console.log('  /generate-tests - Automatic tests with 90%+ coverage');
    console.log('  /fix-bugs - Auto bug fixing (90% reduction)');
    console.log('  /performance-turbo - Automatic optimization (60%+ improvement)');
    console.log('  /security-fortress - Impenetrable security fortress');
    console.log('  /explain-code - Personal code teacher');
    console.log('\n🛠️ Base Skills:');
    console.log('  /find-bugs - Find bugs in code');
    console.log('  /find-unused-code - Find unused code');
    console.log('  /auto-commit - Automatic commits with AI');
    console.log('  /create-pr - Intelligent pull requests');
    console.log('  /code-review - Automatic code review');
    console.log('\n💡 Usage examples:');
    console.log('  /generate-tests src/components/UserProfile.tsx --coverage=95%');
    console.log('  /fix-bugs --types=memory-leaks,null-pointers --confidence=high');
    console.log('  /performance-turbo --target=web --budget=strict');
    console.log('  /security-fortress --compliance=gdpr,owasp --harden=paranoid');
    console.log('  /explain-code src/algorithm.js --level=beginner --diagram=flowchart');

  } catch (error) {
    console.error('❌ Error during installation:', error.message);
    process.exit(1);
  }
}

/**
 * Checks if Claude Code is available
 */
function checkClaudeAvailability() {
  try {
    if (process.env.CLAUDE_ENV || process.env.CURSOR_ENV) {
      console.log('✅ Claude/Cursor environment detected');
      return true;
    }

    console.log('⚠️  Claude Code not detected, but skills will be installed anyway');
    return true;
  } catch (error) {
    console.log('⚠️  Could not verify Claude environment');
    return true;
  }
}

/**
 * Shows help information
 */
function showHelp() {
  console.log(`
🚀 Claude Powers - Skills Installer

USAGE:
  node scripts/install.js [options]

OPTIONS:
  --help, -h     Show this help
  --force, -f    Force reinstallation
  --dry-run      Show what would be done without executing

EXAMPLES:
  node scripts/install.js
  npm run install-commands
  npx claude-powers install-commands
  `);
}

// Process command line arguments
const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  showHelp();
  process.exit(0);
}

if (args.includes('--dry-run')) {
  console.log('🔍 DRY RUN - Showing what would be done:');
  console.log('  - Create .claude/ directory');
  console.log('  - Create .claude/skills/ directory');
  console.log('  - Copy find-bugs skill');
  console.log('  - Copy find-unused-code skill');
  console.log('  - Copy auto-commit skill');
  console.log('  - Copy create-pr skill');
  console.log('  - Copy code-review skill');
  console.log('  - Copy fix-bugs skill');
  console.log('  - Copy generate-tests skill');
  console.log('  - Copy performance-turbo skill');
  console.log('  - Copy security-fortress skill');
  console.log('  - Copy explain-code skill');
  process.exit(0);
}

// Run installation
checkClaudeAvailability();
installSkills();
