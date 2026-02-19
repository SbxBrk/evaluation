
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C5 extends Uint8ClampedArray {

        constructor(a7, a8) {
FuzzerInjectionPoint(4);
            super();
FuzzerInjectionPoint(5);
            super.length;
FuzzerInjectionPoint(6);
        }

    }
FuzzerInjectionPoint(8);
    new C5();
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0(v11, v11, v11);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v11, f0, v11);