
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let [i7, i8] = (() => {
FuzzerInjectionPoint(3);
            const v4 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(9);
            return [0, 10];
FuzzerInjectionPoint(10);
        })();

        (() => {
FuzzerInjectionPoint(12);
            let v9 = i8 % i8;
FuzzerInjectionPoint(13);
            function f10(a11, a12) {
FuzzerInjectionPoint(14);
                return a2;
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            const v13 = f10(i8, f0);
FuzzerInjectionPoint(17);
            function f14(a15, a16, a17) {
FuzzerInjectionPoint(18);
                return Array.find(v13);
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            class C20 {

            }
FuzzerInjectionPoint(22);
            v9++;
FuzzerInjectionPoint(23);
            return i7;
FuzzerInjectionPoint(24);
        })();

        ) {
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    return f0;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f0(f0(f0, f0, f0), f0, f0);
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(31);
f0();