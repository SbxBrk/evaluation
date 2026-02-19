
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray(3);
FuzzerInjectionPoint(2);
4096 / 4096;
FuzzerInjectionPoint(3);
const v5 = -4096;
FuzzerInjectionPoint(4);
const v6 = v5 !== v5;
FuzzerInjectionPoint(5);
v6 && v6;
FuzzerInjectionPoint(6);
v5 % v5;
FuzzerInjectionPoint(7);
const v10 = new Uint8Array(4096);
FuzzerInjectionPoint(8);
let v11 = 55;
FuzzerInjectionPoint(9);
v11--;
FuzzerInjectionPoint(10);
v11--;
FuzzerInjectionPoint(11);
v11 >> v11;
FuzzerInjectionPoint(12);
const v16 = new Float64Array(v11);
FuzzerInjectionPoint(13);
const v17 = v16?.findLastIndex;
FuzzerInjectionPoint(14);
v17.name = v17;
FuzzerInjectionPoint(15);
try { new v17(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(16);
function f19(a20, a21, a22, a23) {
FuzzerInjectionPoint(17);
    ~a20;
FuzzerInjectionPoint(18);
    a21 - a21;
FuzzerInjectionPoint(19);
    a23--;
FuzzerInjectionPoint(20);
    a20 >> a20;
FuzzerInjectionPoint(21);
    a21 * a21;
FuzzerInjectionPoint(22);
    a22--;
FuzzerInjectionPoint(23);
    const v30 = a20 % a20;
FuzzerInjectionPoint(24);
    v30 ^ v30;
FuzzerInjectionPoint(25);
    const v32 = -a22;
FuzzerInjectionPoint(26);
    v32 !== v32;
FuzzerInjectionPoint(27);
    const v34 = a23 & a23;
FuzzerInjectionPoint(28);
    return v34 - v34;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
("function").matchAll();
FuzzerInjectionPoint(31);
("n").search("n");
FuzzerInjectionPoint(32);
try { undefined.toString(v10); } catch (e) {}
FuzzerInjectionPoint(33);
const v43 = new Int16Array();
FuzzerInjectionPoint(34);
v43.lastIndexOf();
FuzzerInjectionPoint(35);
const v45 = new Int16Array();
FuzzerInjectionPoint(36);
try { v45.reduce("n"); } catch (e) {}
FuzzerInjectionPoint(37);
const v47 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(43);
const v48 = v47.constructor;
FuzzerInjectionPoint(44);
try { new v48(4096); } catch (e) {}
FuzzerInjectionPoint(45);
const v50 = v47.exports;
FuzzerInjectionPoint(46);
v50.h = v50;