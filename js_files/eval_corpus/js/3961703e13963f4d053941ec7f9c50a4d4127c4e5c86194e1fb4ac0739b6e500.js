
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = (a5, a6, a7, a8) => {
FuzzerInjectionPoint(2);
};
FuzzerInjectionPoint(3);
const v9 = {};
FuzzerInjectionPoint(4);
const v10 = {};
FuzzerInjectionPoint(5);
const v11 = {};
FuzzerInjectionPoint(6);
try { gc(); } catch (e) {}
FuzzerInjectionPoint(7);
const v19 = ("async")[1]?.constructor;
FuzzerInjectionPoint(8);
try { new v19("constructor"); } catch (e) {}
FuzzerInjectionPoint(9);
let v21;
FuzzerInjectionPoint(10);
try { v21 = ("async").toWellFormed(); } catch (e) {}
FuzzerInjectionPoint(11);
try { v21.blink(); } catch (e) {}
FuzzerInjectionPoint(12);
const v24 = gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(13);
v24.constructor = v4;
FuzzerInjectionPoint(14);
const v25 = v24?.constructor;
FuzzerInjectionPoint(15);
let v26;
FuzzerInjectionPoint(16);
try { v26 = new v25(v24); } catch (e) {}
FuzzerInjectionPoint(17);
v26 ?? v26;
FuzzerInjectionPoint(18);
const v28 = new Uint16Array(549);
FuzzerInjectionPoint(19);
const v29 = v28?.findLastIndex;
FuzzerInjectionPoint(20);
try { new v29(257); } catch (e) {}
FuzzerInjectionPoint(21);
v28[248] = v28;
FuzzerInjectionPoint(22);
11 * 11;
FuzzerInjectionPoint(23);
new BigInt64Array(11);
FuzzerInjectionPoint(24);
for (let v35 = 0; v35 < 2; v35++) {
FuzzerInjectionPoint(25);
    var a = v35;
FuzzerInjectionPoint(26);
    try { v9.o(v29, 11); } catch (e) {}
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
function f41() {
FuzzerInjectionPoint(29);
    return -4294967295;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v43 = f41();
FuzzerInjectionPoint(32);
function f44(a45, a46, a47) {
FuzzerInjectionPoint(33);
    const v48 = { f: v43 };
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
~229;
FuzzerInjectionPoint(36);
229 + 229;
FuzzerInjectionPoint(37);
BigInt64Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(38);
let v54;
FuzzerInjectionPoint(39);
try { v54 = new BigInt64Array(v21, "65537", "65537"); } catch (e) {}
FuzzerInjectionPoint(40);
v54.d = v54;
FuzzerInjectionPoint(41);
new BigInt64Array(229);
FuzzerInjectionPoint(42);
const v62 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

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
FuzzerInjectionPoint(55);
const v63 = v62?.constructor;
FuzzerInjectionPoint(56);
const v66 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x04, 0x7D, 0x7E, 0x7D, 0x7C, 0x00, 0x60, 0x03,

    0x7D, 0x7F, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x01, 0x00, 0x0D, 0x05, 0x02, 0x00, 0x00, 0x00, 0x01,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(64);
f41(1, f41, 1);
FuzzerInjectionPoint(65);
new Float32Array(512);
FuzzerInjectionPoint(66);
%VerifyType([]);
FuzzerInjectionPoint(67);
v66.exports;
FuzzerInjectionPoint(68);
try { new v63(v62); } catch (e) {}