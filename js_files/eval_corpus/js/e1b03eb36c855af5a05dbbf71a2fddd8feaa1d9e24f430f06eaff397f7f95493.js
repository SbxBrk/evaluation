
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    class C6 {

        static [512] = 6;

    }
FuzzerInjectionPoint(5);
    C6[512] = a3;
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
f2(f2, v7, v7);