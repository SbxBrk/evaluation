
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    class C6 {

        static [512] = 16;

    }
FuzzerInjectionPoint(5);
    return C6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1, f1, f1);
FuzzerInjectionPoint(8);
const v8 = f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(f1, 512, v8);