const merge = require('webpack-merge')

const path = require('path');

const renderer = require('./renderer.additions');

// const lol = {
//   'context': '/Users/kirbo/Projects/twotter',
//   'devtool': 'nosources-source-map',
//   'externals': [
//     'axios',
//     'devtron',
//     'electron-devtools-installer',
//     'electron-json-storage-sync',
//     'electron-log',
//     'moment',
//     'obs-websocket-js',
//     'tmi.js',
//     'electron',
//     'webpack',
//     'electron-devtools-installer'
//   ],
//   'node': {
//     '__dirname': false,
//     '__filename': false
//   },
//   'output': {
//     'filename': '[name].js',
//     'chunkFilename': '[name].bundle.js',
//     'libraryTarget': 'commonjs2',
//     'path': '/Users/kirbo/Projects/twotter/dist/renderer'
//   },
//   'target': 'electron-renderer',
//   'resolve': {
//     'alias': {
//       '@': '/Users/kirbo/Projects/twotter/src/renderer',
//       'common': '/Users/kirbo/Projects/twotter/src/common'
//     },
//     'extensions': [
//       '.js',
//       '.ts',
//       '.tsx',
//       '.json',
//       '.node',
//       '.css'
//     ]
//   },
//   'module': {
//     'rules': [
//       {
//         'test': {},
//         'exclude': {},
//         'use': {
//           'loader': 'babel-loader',
//           'options': {
//             'presets': [
//               [
//                 null,
//                 {
//                   'modules': false,
//                   'targets': {
//                     'electron': '7.1.10'
//                   }
//                 }
//               ],
//               [
//                 null
//               ],
//               [
//                 null
//               ]
//             ],
//             'plugins': [
//               null
//             ]
//           }
//         }
//       },
//       {
//         'test': {},
//         'use': 'node-loader'
//       },
//       {
//         'test': {},
//         'use': [
//           '/Users/kirbo/Projects/twotter/node_modules/mini-css-extract-plugin/dist/loader.js',
//           {
//             'loader': 'css-loader',
//             'options': {
//               'modules': 'global'
//             }
//           }
//         ]
//       },
//       {
//         'test': {},
//         'use': [
//           '/Users/kirbo/Projects/twotter/node_modules/mini-css-extract-plugin/dist/loader.js',
//           {
//             'loader': 'css-loader',
//             'options': {
//               'modules': 'global'
//             }
//           },
//           'less-loader'
//         ]
//       },
//       {
//         'test': {},
//         'use': [
//           '/Users/kirbo/Projects/twotter/node_modules/mini-css-extract-plugin/dist/loader.js',
//           {
//             'loader': 'css-loader',
//             'options': {
//               'modules': 'global'
//             }
//           },
//           'sass-loader'
//         ]
//       },
//       {
//         'test': {},
//         'use': {
//           'loader': 'url-loader',
//           'options': {
//             'limit': 10240,
//             'name': 'imgs/[name]--[folder].[ext]'
//           }
//         }
//       },
//       {
//         'test': {},
//         'loader': 'url-loader',
//         'options': {
//           'limit': 10240,
//           'name': 'media/[name]--[folder].[ext]'
//         }
//       },
//       {
//         'test': {},
//         'use': {
//           'loader': 'url-loader',
//           'options': {
//             'limit': 10240,
//             'name': 'fonts/[name]--[folder].[ext]'
//           }
//         }
//       },
//       {
//         'test': {},
//         'use': {
//           'loader': 'html-loader'
//         }
//       },
//       {
//         'test': {},
//         'exclude': {},
//         'use': [
//           {
//             'loader': 'ts-loader',
//             'options': {
//               'transpileOnly': false,
//               'appendTsSuffixTo': [
//                 {}
//               ],
//               'configFile': '/Users/kirbo/Projects/twotter/tsconfig.json'
//             }
//           }
//         ]
//       }
//     ]
//   },
//   'plugins': [
//     {
//       'options': {
//         'template': '!!html-loader?minimize=false&url=false!/Users/kirbo/Projects/twotter/dist/.renderer-index-template.html',
//         'filename': 'index.html',
//         'hash': false,
//         'inject': true,
//         'compile': true,
//         'favicon': false,
//         'minify': false,
//         'cache': true,
//         'showErrors': true,
//         'chunks': 'all',
//         'excludeChunks': [],
//         'chunksSortMode': 'auto',
//         'meta': {},
//         'title': 'Webpack App',
//         'xhtml': false,
//         'nodeModules': null
//       }
//     },
//     {
//       'definitions': {
//         '__static': 'process.resourcesPath + \'/static\''
//       }
//     },
//     {
//       'options': {
//         'filename': 'styles.css',
//         'chunkFilename': '[id].styles.css'
//       }
//     },
//     {
//       'options': {
//         'minimize': true,
//         'test': {}
//       }
//     },
//     {
//       'dllManifest': null
//     }
//   ],
//   'optimization': {
//     'nodeEnv': 'production',
//     'minimizer': [
//       {
//         'options': {
//           'test': {},
//           'extractComments': false,
//           'sourceMap': true,
//           'cache': false,
//           'parallel': true,
//           'terserOptions': {
//             'output': {
//               'comments': {}
//             }
//           }
//         }
//       }
//     ],
//     'minimize': true,
//     'concatenateModules': true,
//     'noEmitOnErrors': true
//   },
//   'mode': 'production',
//   'entry': {
//     'renderer': [
//       '/Users/kirbo/Projects/twotter/src/renderer/index.tsx'
//     ]
//   }
// }

const configurations = {
  devtool: false,
  output: {
    filename: '[name].js',
    chunkFilename: '[name].bundle.js',
    libraryTarget: 'commonjs2',
    path: path.resolve(__dirname, '..', '..', 'dist', 'overlay'),
  },
  target: 'web',
  entry: {
    overlay: [
      path.resolve(__dirname, '..', '..', 'src', 'renderer', 'index.tsx'),
    ]
  }
};

module.exports = async env => {
  return merge(await webpackRenderer(env), configurations)
}


[
  new TerserPlugin({
    "extractComments": false,
    "sourceMap": false,
    "cache": false,
    "parallel": true,
    "terserOptions": {
      "output": {
        "comments": {}
      }
    }
  }),
]
