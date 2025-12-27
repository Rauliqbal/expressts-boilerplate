#!/usr/bin/env ts-node
import * as fs from 'fs';
import * as path from 'path';

const fullCommand = process.argv[2] || ""; 
const [action, name] = fullCommand.split(':');

const makeFile = (type: 'controller' | 'service', fileNameInput: string) => {
  if (!fileNameInput) {
    console.error(`❌ Error: Nama ${type} harus diisi!`);
    process.exit(1);
  }

  const className = fileNameInput.charAt(0).toLowerCase() + fileNameInput.slice(1);
  
  // Konfigurasi Path Berdasarkan Tipe
  const config = {
    controller: {
      stub: 'controller/default.stub',
      outputDir: 'src/controllers',
      suffix: 'Controller'
    },
    service: {
      stub: 'service/default.stub',
      outputDir: 'src/services',
      suffix: 'Service'
    }
  };

  const selected = config[type];
  const fileName = `${className}${selected.suffix}.ts`;
  const targetDir = path.join(process.cwd(), selected.outputDir);
  const filePath = path.join(targetDir, fileName);

  // 1. Cek/Buat folder output
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  // 2. Cek apakah file sudah ada
  if (fs.existsSync(filePath)) {
    console.error(`⚠️  Warning: ${fileName} sudah ada di ${selected.outputDir}`);
    return;
  }

  // 3. Baca stub dari folder yang rapi
  const stubPath = path.join(process.cwd(), 'start', selected.stub);
  if (!fs.existsSync(stubPath)) {
    console.error(`❌ Error: Template stub untuk ${type} tidak ditemukan!`);
    return;
  }

  let content = fs.readFileSync(stubPath, 'utf8');
  content = content.replace(/\[Name\]/g, className);

  // 4. Tulis file
  fs.writeFileSync(filePath, content);
  console.log(`🚀 ExpresStack: Berhasil membuat ${type} baru di ${selected.outputDir}/${fileName}`);
};

// Routing Command
switch (action) {
  case 'controller':
    makeFile('controller', name);
    break;
  case 'service':
    makeFile('service', name);
    break;
  default:
    console.log("Perintah tidak dikenal. Contoh: node nice controller:User");
}
