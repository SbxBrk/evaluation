
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    return Int32Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(f5, "results", { value: Int32Array });
FuzzerInjectionPoint(9);
f5.parameters = C1;
FuzzerInjectionPoint(10);
const v8 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

    0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

    0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

    0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

    0x01, 0x02, 0x00, 0x0B,

])));
FuzzerInjectionPoint(17);
const v11 = v8.exports.w0.constructor;
FuzzerInjectionPoint(18);
try { new v11(f5); } catch (e) {}