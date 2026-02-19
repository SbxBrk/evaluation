
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    function f6(a7, a8) {
FuzzerInjectionPoint(7);
        return C1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(C1, Symbol.toPrimitive, { enumerable: true, value: f5 });
FuzzerInjectionPoint(12);
C1[0] = C1;
FuzzerInjectionPoint(13);
function f11(a12) {
FuzzerInjectionPoint(14);
    return a12;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
Object.defineProperty(f11, "results", { value: Int32Array });
FuzzerInjectionPoint(17);
f11.parameters = C1;
FuzzerInjectionPoint(18);
const v14 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

    0x01, 0x60, 0x00, 0x00, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01,

    0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01,

    0x02, 0x77, 0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04,

    0x01, 0x02, 0x00, 0x0B,

])));
FuzzerInjectionPoint(25);
const v17 = v14.exports.w0.constructor;
FuzzerInjectionPoint(26);
try { new v17(f11); } catch (e) {}