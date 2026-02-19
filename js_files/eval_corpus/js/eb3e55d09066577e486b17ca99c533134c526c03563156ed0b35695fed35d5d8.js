
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v3 = new Int32Array(1000);
FuzzerInjectionPoint(4);
v3[150];
FuzzerInjectionPoint(5);
new Float64Array(6);
FuzzerInjectionPoint(6);
Uint8ClampedArray.prototype;
FuzzerInjectionPoint(7);
new Uint8ClampedArray(127);
FuzzerInjectionPoint(8);
function f15() {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const t9 = "m";
FuzzerInjectionPoint(11);
t9[0] = "m";
FuzzerInjectionPoint(12);
let v17 = "9007199254740990";
FuzzerInjectionPoint(13);
function f18() {
FuzzerInjectionPoint(14);
    return v17;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
4 !== 4;
FuzzerInjectionPoint(17);
v17 = "m";
FuzzerInjectionPoint(18);
const v24 = %WasmStruct();
FuzzerInjectionPoint(19);
const v26 = new BigInt64Array(4);
FuzzerInjectionPoint(20);
new Uint16Array(1629);
FuzzerInjectionPoint(21);
Float64Array.length;
FuzzerInjectionPoint(22);
const v33 = new Float64Array();
FuzzerInjectionPoint(23);
const v36 = new Int32Array(1024);
FuzzerInjectionPoint(24);
v36[706] = v36;
FuzzerInjectionPoint(25);
const v39 = BigInt64Array.valueOf;
FuzzerInjectionPoint(26);
try { v39(); } catch (e) {}
FuzzerInjectionPoint(27);
let v41;
FuzzerInjectionPoint(28);
try { v41 = v39(); } catch (e) {}
FuzzerInjectionPoint(29);
v41 ?? v41;
FuzzerInjectionPoint(30);
const v43 = new BigInt64Array(129);
FuzzerInjectionPoint(31);
try { v43.at(f0); } catch (e) {}
FuzzerInjectionPoint(32);
const v47 = new Uint8Array(512);
FuzzerInjectionPoint(33);
v47[31] = v47;
FuzzerInjectionPoint(34);
const v50 = Uint16Array.length;
FuzzerInjectionPoint(35);
const v53 = new Float32Array(6);
FuzzerInjectionPoint(36);
try { v53.set(v50); } catch (e) {}
FuzzerInjectionPoint(37);
let v55;
FuzzerInjectionPoint(38);
try { v55 = v53.map(v53); } catch (e) {}
FuzzerInjectionPoint(39);
v55 ?? v55;
FuzzerInjectionPoint(40);
new Int16Array(3847);
FuzzerInjectionPoint(41);
const v60 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(42);
v60[4] = v60;
FuzzerInjectionPoint(43);
v60[9] = v60;
FuzzerInjectionPoint(44);
const v61 = [-16787,-1098236850];
FuzzerInjectionPoint(45);
const v62 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(46);
function F63(a65, a66) {
FuzzerInjectionPoint(47);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(48);
    const v67 = this?.constructor;
FuzzerInjectionPoint(49);
    try { new v67(v26, v26); } catch (e) {}
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
const v69 = new F63(v60, v60);
FuzzerInjectionPoint(52);
v69.length = v69;
FuzzerInjectionPoint(53);
const v70 = new F63(v60, v60);
FuzzerInjectionPoint(54);
const v71 = {

    apply: f15,

    get: f15,

    getOwnPropertyDescriptor: f15,

    getPrototypeOf: f15,

    ownKeys: f18,

};
FuzzerInjectionPoint(61);
try { v71.ownKeys(); } catch (e) {}
FuzzerInjectionPoint(62);
new Proxy(v33, v71);
FuzzerInjectionPoint(63);
const v77 = 1e-15 + 1e-15;
FuzzerInjectionPoint(64);
v77 - v77;
FuzzerInjectionPoint(65);
let v79 = 0.7445986454425726;
FuzzerInjectionPoint(66);
v79++;
FuzzerInjectionPoint(67);
const v81 = v79 >> v79;
FuzzerInjectionPoint(68);
const v84 = ([v70,v61,[v60,1e-15,v79,v61,-207.33561035990272],-207.33561035990272,v62])[4];
FuzzerInjectionPoint(69);
v84[1] = v84;
FuzzerInjectionPoint(70);
[-207.33561035990272,v61];
FuzzerInjectionPoint(71);
const v89 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(79);
const v90 = v89?.constructor;
FuzzerInjectionPoint(80);
try { new v90(v53); } catch (e) {}
FuzzerInjectionPoint(81);
/()7/dvsgi;
FuzzerInjectionPoint(82);
try { ("L").codePointAt(3847); } catch (e) {}
FuzzerInjectionPoint(83);
try { Math.expm1(v81); } catch (e) {}
FuzzerInjectionPoint(84);
10 >>> 10;
FuzzerInjectionPoint(85);
Math.exp(BigInt64Array);
FuzzerInjectionPoint(86);
BigInt64Array - 0.5691699187987372;
FuzzerInjectionPoint(87);
gc();