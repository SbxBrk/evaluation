
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = f0();
FuzzerInjectionPoint(5);
new BigInt64Array(10);
FuzzerInjectionPoint(6);
new Int8Array(10);
FuzzerInjectionPoint(7);
const v10 = f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
function f12(a13, a14) {
FuzzerInjectionPoint(10);
    class C15 {

    }
FuzzerInjectionPoint(12);
    const v16 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v17 = f12(v4, v10);
FuzzerInjectionPoint(21);
Math.cosh();
FuzzerInjectionPoint(22);
Math.atan();
FuzzerInjectionPoint(23);
new Int8Array();
FuzzerInjectionPoint(24);
const v24 = {};
FuzzerInjectionPoint(25);
f12(f0, v17);
FuzzerInjectionPoint(26);
new Uint8ClampedArray(1072);
FuzzerInjectionPoint(27);
new Uint16Array(4294967295);
FuzzerInjectionPoint(28);
[WeakMap,WeakMap,WeakMap];
FuzzerInjectionPoint(29);
class C43 {

    #c = -7462;

}
FuzzerInjectionPoint(32);
const v44 = C43.constructor;
FuzzerInjectionPoint(33);
try { v44(); } catch (e) {}