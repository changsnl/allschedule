'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "6b9ef288045159dc7863283f707fe774",
".git/config": "8587e777e0cf277965185abf647903db",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "28ee246940616deb191aedb407a3888e",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "ca76b3385582a290f9f912e9c4119c15",
".git/logs/refs/heads/main": "c44e62daee92ff83839505a63d3ddbe7",
".git/logs/refs/remotes/origin/main": "7293bc98a103f65768c44eec3c484547",
".git/objects/02/1bf0fa9342d6a9b402f7a9efec5a2730f25032": "1077f1feb673de87fa9d9beea6808abb",
".git/objects/05/dbb65aced975b29ebe8c89d22f54aeb918a89e": "24b629e02406e098c876a320bc52ccda",
".git/objects/08/27c17254fd3959af211aaf91a82d3b9a804c2f": "360dc8df65dabbf4e7f858711c46cc09",
".git/objects/0b/932aa55e0371de3636f8fb6b8b1353939c48db": "28705e3b77dc036dc334f7cddb61326e",
".git/objects/0d/16b88a96e0dcd402c0a1a89d3c57126a5d0c09": "c0f4120f4a573902024cdaa2867f854c",
".git/objects/14/3d8ba7cd4981595ccab9246d9cc82a58209662": "4acce2723b49e574c60eee3b021b1595",
".git/objects/14/41876d527fce853f1a65cf2ea428e29f7ce6aa": "548393f1a4419c51b1d27357819c70f8",
".git/objects/17/03835cf905e84cc8aebff168602e49c26c64a6": "1a3b1f7af2cc90b3983b503654ab2ac5",
".git/objects/17/97ccc2e36dabca421526e54d1f965c9d145115": "3a83fe3a6877fb872b95cf769a902f71",
".git/objects/18/801493e16c4d3a2e5ae7647ea379b3f18b68ff": "062f2c50bc854bee46a0e6e50c2ffd00",
".git/objects/1e/b75782bd785b3894a32ebe544191c3022250ea": "43774422b7549a9c29600ba9f74d170e",
".git/objects/1f/b16c223550b6c59c4d3e8243f90e1247f12dde": "711f42530a61be619dd00bae06345419",
".git/objects/2c/6619d97009b5901079dea4912bbc1adfcaeb07": "d23889d67459b1a08160ca6e74262d6e",
".git/objects/2f/dd8e8bd5948b4e750d5abb4d233287ac69a70d": "118dfe06c31ad6c66c549966a8d284b1",
".git/objects/31/1e06d9f4bda6dd0c66f5b830b3e20ce150c0f4": "46fdb9a0ce1fb66197c3d87353071fda",
".git/objects/31/65ba8c3bac83f56ecea84e182a4f44c68bf34a": "9f17b118f9117a85458209f3dbf1e347",
".git/objects/37/ff2a1e3f25c043c45a2759259a387d1a05d0c3": "2f9154ccda945aea56fdbbb7f3b6a68d",
".git/objects/3a/8cda5335b4b2a108123194b84df133bac91b23": "1636ee51263ed072c69e4e3b8d14f339",
".git/objects/3e/558d66c973d97721a022eddc83335ff77c693d": "db6b214b694b0c98e121bc01569736d8",
".git/objects/42/c6e6e6de3d93d05e666b04e6ef12ffc4e2df95": "6aa246c187d8d347f1e9a27ed6aba79a",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/4f/0c0b80d94d48ab0de43e35e2443176173a95ec": "d21ca400f142b9f73ca9ea17c39dd8c9",
".git/objects/4f/7265082bcdc79142e27f2533456b691ca52038": "23102cb5bcba5229cb56192e4304e496",
".git/objects/51/03e757c71f2abfd2269054a790f775ec61ffa4": "d437b77e41df8fcc0c0e99f143adc093",
".git/objects/51/1422c1ed0ef0fdb6f003b8b6790ba5ef09f98b": "5ba71a3b74c15491714e3b090c35fe2f",
".git/objects/51/90383c5a7f35cbdea935046b61148b9c8d9ab8": "809e6501da499e6590d2e62723f993cc",
".git/objects/58/8e9bc06e93098724ccaa6e891bc2673d44a7ba": "e7f15b0f105bbadfededc2e86a589a1f",
".git/objects/58/b4bb31caaf2b52b75272603f89790578ecf1a1": "ae2f42caf1dbfd46af859bcd20682a84",
".git/objects/59/f098c823ee3988ed2691a8b1062e6ba175ea1a": "18efc0f90cc8de5c0ed6ba442763ce1a",
".git/objects/5a/28803c55d908594c3fa1ad7bed01638d936d2e": "4864f7f326355066c6e12c706619b921",
".git/objects/5c/462747a99056319d18018b333d24c1468a9f35": "3439b7b4687f32d7587236022d020331",
".git/objects/68/43fddc6aef172d5576ecce56160b1c73bc0f85": "2a91c358adf65703ab820ee54e7aff37",
".git/objects/69/02a01d60310a78e2f83a5c01fbe4d48ea114c1": "c13d34953de73ad98e856d557f052394",
".git/objects/69/dd618354fa4dade8a26e0fd18f5e87dd079236": "8cc17911af57a5f6dc0b9ee255bb1a93",
".git/objects/6a/517f04cdc374c41a1a43fe3984bbd86f70291b": "cd938f256f2071e9c1a885295a4f7687",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6e/ed2978aac9b0d182bde8107f59acf004c805a3": "50067323465286998948fa5912c67f88",
".git/objects/6e/ff2629b3f821784e0db39fb288b6ec50977975": "a81fb51deb7641e255421c4c2b420f85",
".git/objects/6f/7661bc79baa113f478e9a717e0c4959a3f3d27": "985be3a6935e9d31febd5205a9e04c4e",
".git/objects/73/4e9b627be36c0b0787123fb96ed83757935150": "1c99cf32f04a6e0ff6098b2108b48ac2",
".git/objects/74/9018ad58c74fbc97d98c9b861c0a4f9ee1f6d4": "d60848550345f5cd3a7f38336bbab0bd",
".git/objects/78/05c35d8032e3d51ce28b46b23461d17e3548b8": "11d4a2cc580dab2d2d3b86d7851b9578",
".git/objects/7c/3463b788d022128d17b29072564326f1fd8819": "37fee507a59e935fc85169a822943ba2",
".git/objects/81/c817fe0aa46ad8bbabb70eefc04c64aa729bc4": "27a1c437b18cee80d299c6560bb25c63",
".git/objects/85/63aed2175379d2e75ec05ec0373a302730b6ad": "997f96db42b2dde7c208b10d023a5a8e",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8e/152b32a6007b48cb0904c8222912b52d16f497": "b5f1d80e5af684be1594496df0ae95c6",
".git/objects/8e/21753cdb204192a414b235db41da6a8446c8b4": "1e467e19cabb5d3d38b8fe200c37479e",
".git/objects/8f/e7af5a3e840b75b70e59c3ffda1b58e84a5a1c": "e3695ae5742d7e56a9c696f82745288d",
".git/objects/90/b2ecc05342a0f1f691865f5d3e14ba7c54c01a": "59acf2a959a22c2fe99fff2f1ebd26fa",
".git/objects/90/ec50c0f01d790af1952d0c8cc583577b36e48c": "7d6c85f38df583cdd9dac33cab12d955",
".git/objects/93/b363f37b4951e6c5b9e1932ed169c9928b1e90": "c8d74fb3083c0dc39be8cff78a1d4dd5",
".git/objects/94/925074529b5dd0fe779dce4403a0de46dd1500": "89ba5a1b3f11f7e5bbb43f9ca7ad32bb",
".git/objects/99/ea7b2b8b33d486228dcadc10a4464900706ed4": "a71cbf5d87c073d7a74f22a70a78d63c",
".git/objects/a0/a533581f6ce86943b5a89bd4b13c7f171bff2d": "890ec5061a28b18f37230f9221624adc",
".git/objects/a2/027517524ee8a00937ca23dc0a47259eead75d": "e73ed1d9709d5782384bbd2e3d33714b",
".git/objects/a5/41caf298ddd8aa33bf244f89d874a1577769e3": "8cdcea5f2bd6da36fc542a33ebb72699",
".git/objects/a6/69dde98acac1b9607ba80505363488cbc4c872": "4264ee3abba800f9b634a8b3918e5feb",
".git/objects/a7/3f4b23dde68ce5a05ce4c658ccd690c7f707ec": "ee275830276a88bac752feff80ed6470",
".git/objects/ac/b2575c3a85542971928dd0ac55bd229b73206b": "f737218acebe59e45cdab7f5e96f81bb",
".git/objects/ad/8f4faa76804b2afefd9faf41301c3bb7ce81e5": "3c5ae19fbd9ef3a13b93fb079d66bc04",
".git/objects/ad/b6aeb97bf739a08e892563019c2676dd07b0cc": "44b2593731c2ac9460a2609adef690cd",
".git/objects/ad/ced61befd6b9d30829511317b07b72e66918a1": "37e7fcca73f0b6930673b256fac467ae",
".git/objects/ae/19704762a100c513b4975c5078c99c2e60f7b6": "4c9d196fa9b47c3ef7736dd604c264a3",
".git/objects/b1/8660b40ab54b7f28a0d9455d4d81f835611fd7": "a5ae3bb64ffceadce013665a05186b61",
".git/objects/b3/ac1fe1e42c96f037bed3ad3b8cc1543634800b": "e5f70d8ee2ec309e412420c7bee9cb36",
".git/objects/b5/52fcd6f210ea2fe9121980229d8058119423d3": "d7c8aea93baafc6b9a7fa0e2a9b4c10b",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/b9/3e39bd49dfaf9e225bb598cd9644f833badd9a": "666b0d595ebbcc37f0c7b61220c18864",
".git/objects/b9/f7f7a5d48e2ac0875c645520ceea2e6e72c4a8": "bae384181b79d3b9ed04d02ad70e6d4f",
".git/objects/bf/e05ca4a568b0de467b617a04b76142c34f46c2": "305f2cbc1f6bfb2622689317b7a87596",
".git/objects/c3/c4f96d15111c100dd7540c8778afb21c10c35a": "f72f5ab04435d0a9dcb1e78aaf7ba9b9",
".git/objects/c4/767aa41777419a8c4431901bd502fa7b743369": "577642980587796565253e837d446271",
".git/objects/c7/68a675598b60df9bc08e966918317587a1d9a9": "f80702afd3b5d9c9f5288434a8ae4b31",
".git/objects/c8/3af99da428c63c1f82efdcd11c8d5297bddb04": "144ef6d9a8ff9a753d6e3b9573d5242f",
".git/objects/ce/abc07e74faecb7d4be6d87522525b9ca32eb95": "efad47172472a1169dd697aead2066f9",
".git/objects/d3/beaf344b4d9d1ef3180227b75a6f7d97b76685": "0b3257443275fce2dbd8d326f9dea66c",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d7/7cfefdbe249b8bf90ce8244ed8fc1732fe8f73": "9c0876641083076714600718b0dab097",
".git/objects/d7/ccca536b879f906992960876317b287292a794": "9766ace14d86a8d4d0e2f01d3f94c16d",
".git/objects/d9/5b1d3499b3b3d3989fa2a461151ba2abd92a07": "a072a09ac2efe43c8d49b7356317e52e",
".git/objects/da/9f8f5cbf5e1aa090312280da6940cdfdb31c62": "0eff9bfa0ada4e86893700834bc8087b",
".git/objects/dd/4b9549a09a85f260155dad35c2c4bae18fa275": "0e788d05da9e8deca10b830cc6877ad8",
".git/objects/e6/a459a6913a90dedf4ae4657d23bb722d04e0ba": "2cce1a9c408cfe1142a66e722b9057cc",
".git/objects/e9/2c04ff91ec96eb5b853ba193ace722fdab8465": "c279c4f22a4d7f060d94df84809901b8",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/e9/c9a886ff00cad6779ca10085b29eede5ddb824": "2c75d10615885d2fb640f8434f0e63f5",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/f0/32901a9a077dbb1d5efcabe1df3c86819657a3": "11367840f4c4ee218be6d0409352b87b",
".git/objects/f3/3e0726c3581f96c51f862cf61120af36599a32": "afcaefd94c5f13d3da610e0defa27e50",
".git/objects/f4/1552f02ffe8a47fecce33a5bf6e0b2fce81d3e": "0593b0cf7248e5ee66acf2d470a04c71",
".git/objects/f4/5129a884c9bc5041c3f06288c0e764696b62be": "46b5a25cfde87952f01cbd2f77e01505",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f6/6da94d7ac04ddfaabdd0eb88f9d91c95c3755c": "77ba455789536fc33885dec49094c91e",
".git/objects/f6/e6c75d6f1151eeb165a90f04b4d99effa41e83": "95ea83d65d44e4c524c6d51286406ac8",
".git/objects/f8/d8ef9f8ef5a7d7d536a72920dca59f4d69cce8": "0b74bbf10e00871e695e39e9db9670ad",
".git/objects/fd/05cfbc927a4fedcbe4d6d4b62e2c1ed8918f26": "5675c69555d005a1a244cc8ba90a402c",
".git/objects/fe/d36d0eb34c949ae049f498be9bc45980babfe9": "f829d1d53f09150af0db1b95ff026cba",
".git/objects/ff/40054f8d2ea148ae13ba6df8d97417695b5cda": "8d6d58d52886e49c34f7af920382e73a",
".git/objects/ff/4555159c61cbeccfb9be782f30d154c5c4ad48": "669d8dfe210a9101d8c81d4cd68f9b4e",
".git/refs/heads/main": "c460312f189bd47f66431a6840cb3725",
".git/refs/remotes/origin/main": "c460312f189bd47f66431a6840cb3725",
"assets/AssetManifest.bin": "693635b5258fe5f1cda720cf224f158c",
"assets/AssetManifest.bin.json": "69a99f98c8b1fb8111c5fb961769fcd8",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "cfec2b13f58f1e0225909702d614df93",
"assets/NOTICES": "2973649250e7358aadc9d4f634255568",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "b9db54ab616a08e6a5e4dcf366a74421",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "89efcbc519103ee8e4c6392488461947",
"/": "89efcbc519103ee8e4c6392488461947",
"main.dart.js": "bde4bc4e659e535aeb9309dacb5e3326",
"manifest.json": "c06efabda539d378a91fcd2e9221ea92",
"version.json": "53f3820679e92dc5856aa26cdb4c3789"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
