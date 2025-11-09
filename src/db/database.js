import * as SQLite from 'expo-sqlite';
import { conferences as seedConferences } from '../data/conferences';
import { Platform } from 'react-native';

// --- Manejo de base de datos ---
// En web simulamos con memoria (sin SQLite)
let db;

if (Platform.OS === 'web') {
  db = {
    data: [],
    execSync: () => {},
    runSync: () => {},
    getAllSync: () => db.data,
  };
} else {
  db = SQLite.openDatabaseSync('confbeer.db');
}

// Crear tabla
export const initDB = () => {
  if (Platform.OS === 'web') return;
  db.execSync(`
    CREATE TABLE IF NOT EXISTS conferences (
      id INTEGER PRIMARY KEY NOT NULL,
      title TEXT,
      speaker TEXT,
      time TEXT,
      description TEXT,
      imageName TEXT
    );
  `);
};

// Insertar todas las conferencias
export const insertMany = (confs) => {
  if (Platform.OS === 'web') {
    db.data = confs;
    return;
  }

  db.execSync('BEGIN TRANSACTION;');
  try {
    confs.forEach((c) => {
      db.runSync(
        `INSERT OR REPLACE INTO conferences (id, title, speaker, time, description, imageName)
         VALUES (?, ?, ?, ?, ?, ?);`,
        [c.id, c.title, c.speaker, c.time, c.description, c.imageName]
      );
    });
    db.execSync('COMMIT;');
  } catch (e) {
    db.execSync('ROLLBACK;');
    console.error('Error al insertar conferencias:', e);
  }
};

// Obtener todas las conferencias
export const getConferences = () => {
  if (Platform.OS === 'web') return db.data;
  return db.getAllSync(`SELECT * FROM conferences ORDER BY id;`);
};

// Inicializar y cargar seed si está vacío
export const initAndSeedIfEmpty = () => {
  if (Platform.OS === 'web') {
    if (!db.data || db.data.length === 0) db.data = seedConferences;
    return;
  }

  initDB();
  const countRes = db.getAllSync('SELECT COUNT(*) as count FROM conferences;');
  const count = countRes[0]?.count || 0;
  if (count === 0) insertMany(seedConferences);
};
