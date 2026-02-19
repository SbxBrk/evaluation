
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741823];
FuzzerInjectionPoint(2);
const v1 = [10,877273978,-15412,-3,127,-15147];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v6 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

        0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

        0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01,

        0x00,

    ])));
FuzzerInjectionPoint(11);
    const v8 = v6.exports.wt0;
FuzzerInjectionPoint(12);
    const v9 = v8.type();
FuzzerInjectionPoint(13);
    const t17 = v8.constructor;
FuzzerInjectionPoint(14);
    new t17(v9, v0);
FuzzerInjectionPoint(15);
    return a4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(18);
const v16 = new BigUint64Array();
FuzzerInjectionPoint(19);
try { v16.with(Uint8Array, v1); } catch (e) {}