#!/usr/bin/env node

const { Command } = require('commander');
const chalk = require('chalk');
const inquirer = require('inquirer');
const ora = require('ora');

const program = new Command();

program
  .name('monorepo-cli')
  .description('CLI utility for the outdated monorepo')
  .version('1.0.0');

program
  .command('hello')
  .description('Say hello')
  .action(async () => {
    const spinner = ora('Loading...').start();
    setTimeout(() => {
      spinner.succeed('Done!');
      console.log(chalk.green('Hello from the CLI!'));
    }, 1000);
  });

program.parse();
