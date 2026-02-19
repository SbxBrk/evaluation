
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /2/uiy;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(12);
const v5 = /{12,a*b/iy;
FuzzerInjectionPoint(13);
class C7 extends Date {

}
FuzzerInjectionPoint(15);
try { Date.UTC(v5, C7, C7, v0); } catch (e) {}