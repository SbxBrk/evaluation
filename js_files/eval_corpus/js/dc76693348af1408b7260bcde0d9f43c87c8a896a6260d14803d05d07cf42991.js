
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
function f2(a3) {
FuzzerInjectionPoint(8);
    class C4 {

        static {
FuzzerInjectionPoint(10);
            if (v1 >= Uint32Array) {
FuzzerInjectionPoint(11);
                super.a;
FuzzerInjectionPoint(12);
            } else {
FuzzerInjectionPoint(13);
                try {
FuzzerInjectionPoint(14);
                    super.push();
FuzzerInjectionPoint(15);
                } catch(e9) {
FuzzerInjectionPoint(16);
                }
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    return Uint32Array;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f2(Uint32Array);
FuzzerInjectionPoint(23);
f2(v1);
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(25);
f2();