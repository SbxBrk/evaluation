
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(7);
function f2() {
FuzzerInjectionPoint(8);
    class C3 {

    }
FuzzerInjectionPoint(10);
    class C5 {

    }
FuzzerInjectionPoint(12);
    function f6(a7, a8) {
FuzzerInjectionPoint(13);
        a7.length;
FuzzerInjectionPoint(14);
        a8.constructor;
FuzzerInjectionPoint(15);
        a8.d = a8;
FuzzerInjectionPoint(16);
        return C3;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f6(22205, -11n);
FuzzerInjectionPoint(19);
    return f6(v1, f6(C5, C5));
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(24);
f2();