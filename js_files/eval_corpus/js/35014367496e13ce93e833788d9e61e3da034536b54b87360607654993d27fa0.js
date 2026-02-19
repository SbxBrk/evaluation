
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

        constructor(a6, a7) {
FuzzerInjectionPoint(4);
            for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
                v9 >>>= 512;
FuzzerInjectionPoint(6);
                --v9;
FuzzerInjectionPoint(7);
                --v9;
FuzzerInjectionPoint(8);
                ("p").lastIndexOf();
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    try { new C4(); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0, f0, f0);
FuzzerInjectionPoint(15);
const v16 = f0(f0, f0, f0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0(v16, f0, v16);