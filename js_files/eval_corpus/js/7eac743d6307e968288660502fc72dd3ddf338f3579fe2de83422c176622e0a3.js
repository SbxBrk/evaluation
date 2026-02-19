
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
function f1(a2, a3) {
FuzzerInjectionPoint(8);
    ({ f: v0 }).f;
FuzzerInjectionPoint(9);
    return v0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f6(a7) {
FuzzerInjectionPoint(12);
    class C8 {

        static {
FuzzerInjectionPoint(14);
            this.toString = f1;
FuzzerInjectionPoint(15);
            try { this(this, this, this); } catch (e) {}
FuzzerInjectionPoint(16);
        }

    }
FuzzerInjectionPoint(18);
    return C8.toString(v0, a7, f1, C8, f6);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f6();
FuzzerInjectionPoint(21);
f6(v0);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(23);
f6(v0);