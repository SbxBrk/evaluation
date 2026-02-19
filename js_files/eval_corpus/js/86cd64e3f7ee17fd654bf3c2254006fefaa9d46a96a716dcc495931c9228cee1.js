
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
constructor().performance.measureMemory();
FuzzerInjectionPoint(2);
let v4 = 1024n;
FuzzerInjectionPoint(3);
class C5 {

}
FuzzerInjectionPoint(5);
function f6(a7, a8) {
FuzzerInjectionPoint(6);
    a8[16] = a8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f9() {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f10(a11) {
FuzzerInjectionPoint(11);
    v4 **= 7n;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(C5, 16, { enumerable: true, get: f9, set: f10 });
FuzzerInjectionPoint(14);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(16);
        f6(this, C5);
FuzzerInjectionPoint(17);
        const v18 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(23);
        f6(this, C5);
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
new C13();
FuzzerInjectionPoint(27);
new C13();
FuzzerInjectionPoint(28);
new C13();