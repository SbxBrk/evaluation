
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return Uint8Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Object.defineProperty(BigInt64Array, "toString", { writable: true, configurable: true, value: f2 });
FuzzerInjectionPoint(5);
Int32Array[0] = BigInt64Array;
FuzzerInjectionPoint(6);
class C5 {

}
FuzzerInjectionPoint(8);
function f6(a7) {
FuzzerInjectionPoint(9);
    return a7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f6, "results", { value: Int32Array });
FuzzerInjectionPoint(12);
f6.parameters = C5;
FuzzerInjectionPoint(13);
const v9 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

    0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

    0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

    0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

    0x01, 0x02, 0x00, 0x0B,

])));
FuzzerInjectionPoint(20);
const v12 = v9.exports.w0.constructor;
FuzzerInjectionPoint(21);
try { new v12(f6); } catch (e) {}