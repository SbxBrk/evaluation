
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(7);
function f1() {
FuzzerInjectionPoint(8);
    class C2 {

    }
FuzzerInjectionPoint(10);
    const v3 = new C2();
FuzzerInjectionPoint(11);
    class C4 {

    }
FuzzerInjectionPoint(13);
    function f5(a6, a7) {
FuzzerInjectionPoint(14);
        a7.d = a7;
FuzzerInjectionPoint(15);
        a7[16];
FuzzerInjectionPoint(16);
        return v3;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f5(v0, f5(C4, C4));
FuzzerInjectionPoint(19);
    return C2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(24);
f1();