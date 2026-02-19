
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = 9007199254740992;
FuzzerInjectionPoint(4);
    this.c = 9007199254740992;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
const v5 = new F0();
FuzzerInjectionPoint(9);
v5.d;
FuzzerInjectionPoint(10);
Int16Array.length;
FuzzerInjectionPoint(11);
new Int16Array();
FuzzerInjectionPoint(12);
const v15 = new Uint16Array();
FuzzerInjectionPoint(13);
let v16 = 2;
FuzzerInjectionPoint(14);
(v16 = -1112664613) - v4;
FuzzerInjectionPoint(15);
const v24 = new Map();
FuzzerInjectionPoint(16);
try { v24.set(Int32Array); } catch (e) {}
FuzzerInjectionPoint(17);
new Int32Array(4096);
FuzzerInjectionPoint(18);
Uint32Array.length;
FuzzerInjectionPoint(19);
const v32 = new Uint32Array(2547);
FuzzerInjectionPoint(20);
Uint16Array[32] = Uint16Array;
FuzzerInjectionPoint(21);
v32.byteOffset = 255;
FuzzerInjectionPoint(22);
v32.valueOf = 255;
FuzzerInjectionPoint(23);
const v36 = [-3.0,7.671356307787423,-3.5777410121041995e+307,0.434585235552978];
FuzzerInjectionPoint(24);
try { v36.pop(); } catch (e) {}
FuzzerInjectionPoint(25);
const v38 = [-542878.1859793034,-997230.3003761946,3.0,4.0,-2.220446049250313e-16,3.0,NaN,-1000000000000.0];
FuzzerInjectionPoint(26);
try { v38.sort(v15); } catch (e) {}
FuzzerInjectionPoint(27);
const v41 = new Int16Array();
FuzzerInjectionPoint(28);
10 != 10;
FuzzerInjectionPoint(29);
const v45 = new Int16Array();
FuzzerInjectionPoint(30);
const v48 = {};
FuzzerInjectionPoint(31);
const v49 = {};
FuzzerInjectionPoint(32);
const v50 = {};
FuzzerInjectionPoint(33);
v50.h = F0;
FuzzerInjectionPoint(34);
v50.f = 1293;
FuzzerInjectionPoint(35);
v50.b = v24;
FuzzerInjectionPoint(36);
const v51 = {};
FuzzerInjectionPoint(37);
v51.h = F0;
FuzzerInjectionPoint(38);
v51.f = 1293;
FuzzerInjectionPoint(39);
v51.e = Int16Array;
FuzzerInjectionPoint(40);
const v52 = new Int8Array(1293);
FuzzerInjectionPoint(41);
v52[152] = v52;
FuzzerInjectionPoint(42);
function f53(a54, a55) {
FuzzerInjectionPoint(43);
    a54 ^ a54;
FuzzerInjectionPoint(44);
    return { c: v41 };
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f53(1293, Uint16Array);
FuzzerInjectionPoint(47);
const v59 = f53(4096, v41);
FuzzerInjectionPoint(48);
try { v59.e(v36, v4, v4); } catch (e) {}
FuzzerInjectionPoint(49);
f53(2547, v32);
FuzzerInjectionPoint(50);
const v64 = new Uint32Array(5);
FuzzerInjectionPoint(51);
v64[4];
FuzzerInjectionPoint(52);
try { new Int32Array(10, 10, v48); } catch (e) {}
FuzzerInjectionPoint(53);
new Int32Array(10);
FuzzerInjectionPoint(54);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(55);
    0 < 3;
FuzzerInjectionPoint(56);
    v45.byteOffset = 5;
FuzzerInjectionPoint(57);
    v45.valueOf = 10;
FuzzerInjectionPoint(58);
    try {
FuzzerInjectionPoint(59);
        v52.join("undefined")[8234];
FuzzerInjectionPoint(60);
    } catch(e76) {
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);