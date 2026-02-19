
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C3 {

        constructor(a5, a6) {
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
                a5 instanceof a5;
FuzzerInjectionPoint(6);
            } catch(e8) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    const v9 = new C3(Number);
FuzzerInjectionPoint(11);
    return v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0(f0));
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();