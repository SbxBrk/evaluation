
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

        constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
            arguments[979] = arguments;
FuzzerInjectionPoint(5);
        }

    }
FuzzerInjectionPoint(7);
    new C2();
FuzzerInjectionPoint(8);
    return a1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f0(f0(f0));
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v11);