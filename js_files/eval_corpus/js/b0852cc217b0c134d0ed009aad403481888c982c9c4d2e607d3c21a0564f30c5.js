
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C2 extends C0 {

}
FuzzerInjectionPoint(5);
new C2();
FuzzerInjectionPoint(6);
class C5 {

}
FuzzerInjectionPoint(8);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(9);
    a7.g = a7;
FuzzerInjectionPoint(10);
    const v13 = {

        toString(a11, a12) {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v16 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(21);
gc();