
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6() {
FuzzerInjectionPoint(2);
    return 9n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = f6?.toString;
FuzzerInjectionPoint(5);
let v8;
FuzzerInjectionPoint(6);
try { v8 = new v7(); } catch (e) {}
FuzzerInjectionPoint(7);
v8 ?? v8;
FuzzerInjectionPoint(8);
const v11 = new Map();
FuzzerInjectionPoint(9);
[1073741824,f6,9n,v11];
FuzzerInjectionPoint(10);
const v13 = [9007199254740990n];
FuzzerInjectionPoint(11);
v13[0] = v13;
FuzzerInjectionPoint(12);
const v14 = [9007199254740990n];
FuzzerInjectionPoint(13);
let v15;
FuzzerInjectionPoint(14);
try { v15 = v14.reduceRight(Map); } catch (e) {}
FuzzerInjectionPoint(15);
let v16;
FuzzerInjectionPoint(16);
try { v16 = v14.flat(); } catch (e) {}
FuzzerInjectionPoint(17);
try { v16.findIndex(v8); } catch (e) {}
FuzzerInjectionPoint(18);
new Uint16Array(8);
FuzzerInjectionPoint(19);
try { new BigInt64Array(v11, Uint16Array, v11); } catch (e) {}
FuzzerInjectionPoint(20);
const v24 = new BigInt64Array(129);
FuzzerInjectionPoint(21);
let v26 = 512 >> 512;
FuzzerInjectionPoint(22);
v26--;
FuzzerInjectionPoint(23);
Uint8ClampedArray.name;
FuzzerInjectionPoint(24);
new Uint8ClampedArray(512);
FuzzerInjectionPoint(25);
function F31() {
FuzzerInjectionPoint(26);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
    const v33 = this?.constructor;
FuzzerInjectionPoint(28);
    try { new v33(); } catch (e) {}
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
new Date();
FuzzerInjectionPoint(31);
for (let v38 = 0; v38 < 100; v38++) {
FuzzerInjectionPoint(32);
    f6();
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v40 = "-767161113" >> "-767161113";
FuzzerInjectionPoint(35);
const v41 = v40 * v40;
FuzzerInjectionPoint(36);
v41 ^ v41;
FuzzerInjectionPoint(37);
Uint8ClampedArray.d = Uint8ClampedArray;
FuzzerInjectionPoint(38);
v40[79] = Uint8ClampedArray;
FuzzerInjectionPoint(39);
const v44 = new F31();
FuzzerInjectionPoint(40);
if (v24 > v8) {
FuzzerInjectionPoint(41);
    try { v15(f6, Map, 9n); } catch (e) {}
FuzzerInjectionPoint(42);
} else {
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
v44.length;
FuzzerInjectionPoint(45);
const v51 = v44?.constructor;
FuzzerInjectionPoint(46);
let v52;
FuzzerInjectionPoint(47);
try { v52 = new v51(); } catch (e) {}
FuzzerInjectionPoint(48);
v52.length = v52;
FuzzerInjectionPoint(49);
const v53 = new F31();
FuzzerInjectionPoint(50);
new Uint32Array([536870912,4]);
FuzzerInjectionPoint(51);
const v57 = v53?.constructor;
FuzzerInjectionPoint(52);
try { new v57(); } catch (e) {}
FuzzerInjectionPoint(53);
const v59 = v53?.constructor;
FuzzerInjectionPoint(54);
try { new v59(); } catch (e) {}
FuzzerInjectionPoint(55);
new F31();
FuzzerInjectionPoint(56);
2 - 2;
FuzzerInjectionPoint(57);
Uint8Array.length = Uint8Array;
FuzzerInjectionPoint(58);
Uint8Array.BYTES_PER_ELEMENT = Uint8Array;
FuzzerInjectionPoint(59);
let v65;
FuzzerInjectionPoint(60);
try { v65 = Uint8Array.bind(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(61);
const v66 = v65.name;
FuzzerInjectionPoint(62);
try { v66.codePointAt(9); } catch (e) {}
FuzzerInjectionPoint(63);
const v68 = new Uint8Array(2);
FuzzerInjectionPoint(64);
v68[1];
FuzzerInjectionPoint(65);
let v70;
FuzzerInjectionPoint(66);
try { v70 = v68.toSorted(v68); } catch (e) {}
FuzzerInjectionPoint(67);
const v71 = v70 ?? v70;
FuzzerInjectionPoint(68);
v71 ?? v71;
FuzzerInjectionPoint(69);
127 - 127;
FuzzerInjectionPoint(70);
-127;
FuzzerInjectionPoint(71);
127 << 127;
FuzzerInjectionPoint(72);
new Uint8Array(127);
FuzzerInjectionPoint(73);
const v79 = new Map();
FuzzerInjectionPoint(74);
let v80;
FuzzerInjectionPoint(75);
try { v80 = v79.has(Map); } catch (e) {}
FuzzerInjectionPoint(76);
v80 || v80;
FuzzerInjectionPoint(77);
v80 && v80;
FuzzerInjectionPoint(78);
let v84;
FuzzerInjectionPoint(79);
try {
FuzzerInjectionPoint(80);
const t0 = 878;
FuzzerInjectionPoint(81);
v84 = t0();
FuzzerInjectionPoint(82);
} catch (e) {}
FuzzerInjectionPoint(83);
const v85 = v84 ?? v84;
FuzzerInjectionPoint(84);
v85 ?? v85;
FuzzerInjectionPoint(85);
v79[10000] = v79;
FuzzerInjectionPoint(86);