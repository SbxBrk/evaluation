
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.e = this;
FuzzerInjectionPoint(4);
    this.e = undefined;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F1();
FuzzerInjectionPoint(7);
const v4 = new F1();
FuzzerInjectionPoint(8);
const v5 = new F1();
FuzzerInjectionPoint(9);
function F6(a8, a9) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    this.b = v5;
FuzzerInjectionPoint(12);
    this.g = v5;
FuzzerInjectionPoint(13);
    this.d = a8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v10 = new F6(v4, v3);
FuzzerInjectionPoint(16);
new F6(v4, v10);
FuzzerInjectionPoint(17);
new F6(v4, undefined);
FuzzerInjectionPoint(18);
536870912n ^ 536870912n;
FuzzerInjectionPoint(19);
const v19 = { e: v4, f: Float32Array, a: 16 };
FuzzerInjectionPoint(20);
const v21 = 7 >>> 7;
FuzzerInjectionPoint(21);
Int16Array.e = Int16Array;
FuzzerInjectionPoint(22);
Int16Array.d = Int16Array;
FuzzerInjectionPoint(23);
const v23 = new Int16Array();
FuzzerInjectionPoint(24);
function f24(a25) {
FuzzerInjectionPoint(25);
    a25 ?? a25;
FuzzerInjectionPoint(26);
    const v27 = [-6.959557397455196,-4.606127887780237e+307,-1000.0,-1.5435725131554025e+308,2.0,1.0,3.0,-Infinity];
FuzzerInjectionPoint(27);
    v27[1] = v27;
FuzzerInjectionPoint(28);
    return a25;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
try { f24(v21); } catch (e) {}
FuzzerInjectionPoint(31);
v23.toString = f24;
FuzzerInjectionPoint(32);
v23[2] = v23;
FuzzerInjectionPoint(33);
Int8Array.d = Int8Array;
FuzzerInjectionPoint(34);
const v31 = new Int8Array();
FuzzerInjectionPoint(35);
const v32 = v31.findLastIndex;
FuzzerInjectionPoint(36);
new F6(v5, Float32Array);
FuzzerInjectionPoint(37);
v31.byteOffset = v21;
FuzzerInjectionPoint(38);
let v37;
FuzzerInjectionPoint(39);
try { v37 = new v32(); } catch (e) {}
FuzzerInjectionPoint(40);
const v38 = v31[80];
FuzzerInjectionPoint(41);
v38 | v38;
FuzzerInjectionPoint(42);
function f40() {
FuzzerInjectionPoint(43);
    const v41 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(44);
    function f42(a43, a44) {
FuzzerInjectionPoint(45);
        a43 === -1230872641n ? a43 : -1230872641n;
FuzzerInjectionPoint(46);
        return v32;
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    f42(v37, v41);
FuzzerInjectionPoint(49);
    v41[2] = v41;
FuzzerInjectionPoint(50);
    const v48 = v41.keys();
FuzzerInjectionPoint(51);
    try { v48.take(Float32Array); } catch (e) {}
FuzzerInjectionPoint(52);
    let v50;
FuzzerInjectionPoint(53);
    try { v50 = v48.reduce(); } catch (e) {}
FuzzerInjectionPoint(54);
    v50 ?? v50;
FuzzerInjectionPoint(55);
    for (let v52 = 0; v52 < 5; v52++) {
FuzzerInjectionPoint(56);
        const v53 = v41[v52];
FuzzerInjectionPoint(57);
        v53 + v53;
FuzzerInjectionPoint(58);
        v53 >>> v53;
FuzzerInjectionPoint(59);
        const v56 = v53 >>> v53;
FuzzerInjectionPoint(60);
        const v57 = v56 == v56;
FuzzerInjectionPoint(61);
        !v57;
FuzzerInjectionPoint(62);
        !(!v57);
FuzzerInjectionPoint(63);
        const v61 = v53 != v53;
FuzzerInjectionPoint(64);
        v61 || v61;
FuzzerInjectionPoint(65);
        !(v61 || v61);
FuzzerInjectionPoint(66);
        const v65 = v61 || v61;
FuzzerInjectionPoint(67);
        v65 || v65;
FuzzerInjectionPoint(68);
        const v67 = v65 && v65;
FuzzerInjectionPoint(69);
        v67 || v67;
FuzzerInjectionPoint(70);
        const v69 = v65 && v65;
FuzzerInjectionPoint(71);
        !v69;
FuzzerInjectionPoint(72);
        v69 || v69;
FuzzerInjectionPoint(73);
    }
FuzzerInjectionPoint(74);
    return v41;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
const v72 = f40();
FuzzerInjectionPoint(77);
v72[5] = v72;
FuzzerInjectionPoint(78);
f40();
FuzzerInjectionPoint(79);
%OptimizeMaglevOnNextCall(f40);
FuzzerInjectionPoint(80);
const v74 = f40();
FuzzerInjectionPoint(81);
v74[5] = v74;
FuzzerInjectionPoint(82);