const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const APPS = [
  { 
    name: 'FaBElo', 
    repo: 'http://github.com/LRojon/FaBElo.git', 
    port: 3001,
    hasWebpackConfig: false 
  },
  { 
    name: 'fablife', 
    repo: 'http://github.com/LRojon/FaBLife.git', 
    port: 3002,
    hasWebpackConfig: false 
  },
  { 
    name: 'FaBSwiss', 
    repo: 'http://github.com/LRojon/FaBSwiss.git', 
    port: 3003,
    hasWebpackConfig: false 
  }
];

const log = (message, type = 'info') => {
  const timestamp = new Date().toLocaleTimeString();
  const emoji = type === 'success' ? '✅' : type === 'error' ? '❌' : '🔧';
  console.log(`${emoji} ${timestamp} - ${message}`);
};

const updateApp = async (app) => {
  const appPath = path.join(__dirname, '..', 'subapps', app.name);
  
  try {
    log(`Mise à jour de ${app.name}...`);
    
    // Pull des derniers changements
    if (fs.existsSync(appPath)) {
      log(`Récupération des dernières modifications pour ${app.name}...`);
      try {
        execSync(`cd "${appPath}" && git pull origin main`, { stdio: 'inherit' });
      } catch (error) {
        // Essayer avec master si main ne fonctionne pas
        execSync(`cd "${appPath}" && git pull origin master`, { stdio: 'inherit' });
      }
    } else {
      log(`Clonage de ${app.name}...`);
      execSync(`git clone ${app.repo} "${appPath}"`, { stdio: 'inherit' });
    }
    
    // Installation des dépendances
    log(`Installation des dépendances pour ${app.name}...`);
    execSync(`cd "${appPath}" && npm install`, { stdio: 'inherit' });
    
    // Configuration Module Federation si pas encore fait
    const webpackConfigPath = path.join(appPath, 'webpack.config.js');
    if (!fs.existsSync(webpackConfigPath)) {
      log(`Création de la configuration Module Federation pour ${app.name}...`);
      createModuleFederationConfig(app, appPath);
    }
    
    // Ajouter les dépendances Module Federation si nécessaire
    const packageJsonPath = path.join(appPath, 'package.json');
    if (fs.existsSync(packageJsonPath)) {
      updatePackageJson(app, packageJsonPath);
    }
    
    log(`${app.name} mis à jour avec succès`, 'success');
    
  } catch (error) {
    log(`Erreur lors de la mise à jour de ${app.name}: ${error.message}`, 'error');
  }
};

const createModuleFederationConfig = (app, appPath) => {
  const appNameLower = app.name.toLowerCase();
  
  const config = `const HtmlWebpackPlugin = require('html-webpack-plugin');
const ModuleFederationPlugin = require('@module-federation/webpack');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';
  
  return {
    mode: argv.mode || 'development',
    entry: './src/index.js',
    
    devServer: {
      port: ${app.port},
      historyApiFallback: true,
      hot: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
    },
    
    resolve: {
      extensions: ['.js', '.jsx', '.ts', '.tsx'],
    },
    
    module: {
      rules: [
        {
          test: /\\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['@babel/preset-react', '@babel/preset-env'],
            },
          },
        },
        {
          test: /\\.css$/,
          use: ['style-loader', 'css-loader'${app.name === 'FaBElo' || app.name === 'fablife' ? ', \'postcss-loader\'' : ''}],
        },
        {
          test: /\\.(png|jpg|jpeg|gif|svg)$/,
          type: 'asset/resource',
        },
      ],
    },
    
    plugins: [
      new ModuleFederationPlugin({
        name: '${appNameLower}',
        filename: 'remoteEntry.js',
        exposes: {
          './App': './src/App.js',
        },
        shared: {
          react: { 
            singleton: true,
            requiredVersion: '^19.2.0',
          },
          'react-dom': { 
            singleton: true,
            requiredVersion: '^19.2.0',
          },${app.name === 'FaBSwiss' ? `
          'react-router-dom': {
            singleton: true,
            requiredVersion: '^6.28.0',
          },` : ''}${app.name === 'FaBElo' ? `
          'lucide-react': {
            singleton: true,
            requiredVersion: '^0.552.0',
          },` : ''}
        },
      }),
      
      new HtmlWebpackPlugin({
        template: './public/index.html',
        title: '${app.name} - Flesh and Blood Tool',
      }),
    ],
    
    optimization: {
      splitChunks: {
        chunks: 'all',
      },
    },
    
    output: {
      publicPath: isProduction ? '/subapps/${app.name}/build/' : 'http://localhost:${app.port}/',
    },
  };
};`;
  
  fs.writeFileSync(path.join(appPath, 'webpack.config.js'), config);
  log(`Configuration Module Federation créée pour ${app.name}`);
};

const updatePackageJson = (app, packageJsonPath) => {
  try {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    
    // Ajouter les dépendances Module Federation si pas présentes
    const moduleFluteDeps = {
      '@module-federation/webpack': '^2.0.0',
      'webpack': '^5.88.0',
      'webpack-cli': '^5.1.0',
      'webpack-dev-server': '^4.15.0',
      'html-webpack-plugin': '^5.5.0',
      'babel-loader': '^9.1.0',
      '@babel/preset-react': '^7.22.0',
      '@babel/preset-env': '^7.22.0',
      'style-loader': '^3.3.0',
      'css-loader': '^6.8.0'
    };
    
    // Ajouter postcss-loader pour FaBElo et fablife
    if (app.name === 'FaBElo' || app.name === 'fablife') {
      moduleFluteDeps['postcss-loader'] = '^7.3.0';
    }
    
    let hasChanges = false;
    
    // Ajouter les dépendances manquantes
    for (const [dep, version] of Object.entries(moduleFluteDeps)) {
      if (!packageJson.dependencies?.[dep] && !packageJson.devDependencies?.[dep]) {
        if (!packageJson.devDependencies) packageJson.devDependencies = {};
        packageJson.devDependencies[dep] = version;
        hasChanges = true;
      }
    }
    
    // Modifier les scripts pour utiliser webpack
    const newScripts = {
      ...packageJson.scripts,
      'start': 'webpack serve --mode development',
      'build': 'webpack --mode production',
      'start:standalone': packageJson.scripts?.start || 'react-scripts start'
    };
    
    if (JSON.stringify(newScripts) !== JSON.stringify(packageJson.scripts)) {
      packageJson.scripts = newScripts;
      hasChanges = true;
    }
    
    if (hasChanges) {
      fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
      log(`Package.json mis à jour pour ${app.name}`);
    }
    
  } catch (error) {
    log(`Erreur lors de la mise à jour du package.json pour ${app.name}: ${error.message}`, 'error');
  }
};

const updateAllApps = async () => {
  log('🚀 Début de la mise à jour de toutes les applications...');
  
  for (const app of APPS) {
    await updateApp(app);
    console.log(''); // Ligne vide pour la lisibilité
  }
  
  log('🎉 Toutes les applications ont été mises à jour !', 'success');
  log('💡 Commandes utiles:', 'info');
  log('   - npm run start:all (démarrer toutes les apps)', 'info');
  log('   - npm run build:all (build toutes les apps)', 'info');
  log('   - npm start (démarrer seulement le hub)', 'info');
};

const installDependencies = async () => {
  log('📦 Installation des dépendances pour toutes les applications...');
  
  for (const app of APPS) {
    const appPath = path.join(__dirname, '..', 'subapps', app.name);
    if (fs.existsSync(appPath)) {
      try {
        log(`Installation des dépendances pour ${app.name}...`);
        execSync(`cd "${appPath}" && npm install`, { stdio: 'inherit' });
      } catch (error) {
        log(`Erreur d'installation pour ${app.name}: ${error.message}`, 'error');
      }
    }
  }
  
  log('📦 Installation terminée !', 'success');
};

// CLI simple
const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case 'install':
    installDependencies().catch(console.error);
    break;
  case 'update':
    updateAllApps().catch(console.error);
    break;
  default:
    log('🔧 Script de gestion des sous-applications FabTools');
    log('Usage:');
    log('  node scripts/update-subapps.js update   - Met à jour toutes les apps depuis GitHub');
    log('  node scripts/update-subapps.js install - Installe les dépendances de toutes les apps');
    break;
}

module.exports = { updateAllApps, installDependencies, updateApp };