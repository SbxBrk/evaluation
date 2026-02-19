
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = "p";
FuzzerInjectionPoint(2);
const v3 = [v2];
FuzzerInjectionPoint(3);
const v4 = ["constructor"];
FuzzerInjectionPoint(4);
[v4,"constructor"];
FuzzerInjectionPoint(5);
5318 % 5318;
FuzzerInjectionPoint(6);
Math.round(v4);
FuzzerInjectionPoint(7);
let v13 = ++v2;
FuzzerInjectionPoint(8);
v13 >>> v13;
FuzzerInjectionPoint(9);
const v15 = Math.pow(5318, 5318);
FuzzerInjectionPoint(10);
v15 ^ v15;
FuzzerInjectionPoint(11);
!(!v4);
FuzzerInjectionPoint(12);
const v19 = v13 >>> v2;
FuzzerInjectionPoint(13);
const v20 = v13 / v4;
FuzzerInjectionPoint(14);
v13++;
FuzzerInjectionPoint(15);
const v22 = -14 < -14;
FuzzerInjectionPoint(16);
-4294967296 - -4294967296;
FuzzerInjectionPoint(17);
const v29 = 549 << 549;
FuzzerInjectionPoint(18);
const v30 = v29 % v29;
FuzzerInjectionPoint(19);
v30 % v30;
FuzzerInjectionPoint(20);
const v32 = (a33, a34, a35, a36) => {
FuzzerInjectionPoint(21);
    !a33;
FuzzerInjectionPoint(22);
    a35 / a35;
FuzzerInjectionPoint(23);
    -a36;
FuzzerInjectionPoint(24);
    function f40() {
FuzzerInjectionPoint(25);
        return a36;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    return "constructor";
FuzzerInjectionPoint(28);
};
FuzzerInjectionPoint(29);
const v42 = v32(v22, v19, v20, v29)[536870888];
FuzzerInjectionPoint(30);
const v43 = {};
FuzzerInjectionPoint(31);
v43.h = v43;
FuzzerInjectionPoint(32);
v43.b = v42;
FuzzerInjectionPoint(33);
const v44 = {};
FuzzerInjectionPoint(34);
v44.c = v44;
FuzzerInjectionPoint(35);
v44.b = v42;
FuzzerInjectionPoint(36);
v44.g = -4294967296;
FuzzerInjectionPoint(37);
const v45 = {};
FuzzerInjectionPoint(38);
v45.c = v45;
FuzzerInjectionPoint(39);
v45.b = v42;
FuzzerInjectionPoint(40);
v45.g = -4294967296;
FuzzerInjectionPoint(41);
v45.h = v42;
FuzzerInjectionPoint(42);
const v46 = {};
FuzzerInjectionPoint(43);
v46.b = v42;
FuzzerInjectionPoint(44);
v46.g = -4294967296;
FuzzerInjectionPoint(45);
v46.h = -14;
FuzzerInjectionPoint(46);
Uint16Array.f = Uint16Array;
FuzzerInjectionPoint(47);
1 >>> 1;
FuzzerInjectionPoint(48);
v3.length = 1;
FuzzerInjectionPoint(49);
try { gc(); } catch (e) {}
FuzzerInjectionPoint(50);
gc.f = gc;
FuzzerInjectionPoint(51);
let v53;
FuzzerInjectionPoint(52);
try { v53 = ("minor").valueOf(); } catch (e) {}
FuzzerInjectionPoint(53);
try { v53.normalize(); } catch (e) {}
FuzzerInjectionPoint(54);
const v57 = ("async")[1]?.constructor;
FuzzerInjectionPoint(55);
try { new v57("constructor"); } catch (e) {}
FuzzerInjectionPoint(56);
let v59;
FuzzerInjectionPoint(57);
try { v59 = ("async").toWellFormed(); } catch (e) {}
FuzzerInjectionPoint(58);
try { v59.blink(); } catch (e) {}
FuzzerInjectionPoint(59);
const v62 = gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(60);
const v63 = v62?.constructor;
FuzzerInjectionPoint(61);
let v64;
FuzzerInjectionPoint(62);
try { v64 = new v63(v62); } catch (e) {}
FuzzerInjectionPoint(63);
v64 ?? v64;
FuzzerInjectionPoint(64);
const v66 = new Uint16Array(549);
FuzzerInjectionPoint(65);
const v67 = v66?.findLastIndex;
FuzzerInjectionPoint(66);
try { new v67(257); } catch (e) {}
FuzzerInjectionPoint(67);
v66[248] = v66;
FuzzerInjectionPoint(68);
11 * 11;
FuzzerInjectionPoint(69);
new BigInt64Array(11);
FuzzerInjectionPoint(70);
~229;
FuzzerInjectionPoint(71);
229 + 229;
FuzzerInjectionPoint(72);
BigInt64Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(73);
let v78;
FuzzerInjectionPoint(74);
try { v78 = new BigInt64Array(v59, "65537", "65537"); } catch (e) {}
FuzzerInjectionPoint(75);
v78.d = v78;
FuzzerInjectionPoint(76);
new BigInt64Array(229);
FuzzerInjectionPoint(77);
const v86 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x10,

    0x02, 0x60, 0x04, 0x7E, 0x7E, 0x7D, 0x7E, 0x00, 0x60, 0x05,

    0x7F, 0x7D, 0x7D, 0x7F, 0x7D, 0x00, 0x03, 0x01, 0x00, 0x04,

    0x01, 0x00, 0x05, 0x05, 0x01, 0x01, 0x08, 0xF4, 0x18, 0x0D,

    0x05, 0x02, 0x00, 0x00, 0x00, 0x01, 0x06, 0x1A, 0x03, 0x7F,

    0x00, 0x41, 0xFF, 0xFF, 0xFF, 0xFF, 0x07, 0x0B, 0x7D, 0x00,

    0x43, 0x00, 0x00, 0x80, 0xFF, 0x0B, 0x7D, 0x00, 0x43, 0x00,

    0x00, 0x80, 0x7F, 0x0B, 0x07, 0x13, 0x03, 0x03, 0x77, 0x67,

    0x30, 0x03, 0x00, 0x03, 0x77, 0x67, 0x31, 0x03, 0x01, 0x03,

    0x77, 0x67, 0x32, 0x03, 0x02, 0x09, 0x01, 0x00, 0x0A, 0x01,

    0x00,

])));
FuzzerInjectionPoint(90);
const v87 = v86?.constructor;
FuzzerInjectionPoint(91);
const v90 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x04, 0x7D, 0x7E, 0x7D, 0x7C, 0x00, 0x60, 0x03,

    0x7D, 0x7F, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x01, 0x00, 0x0D, 0x05, 0x02, 0x00, 0x00, 0x00, 0x01,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(99);
v90.exports;
FuzzerInjectionPoint(100);
try { new v87(v86); } catch (e) {}