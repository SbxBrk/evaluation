
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v5 = {

        [-4294967295](a4) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    v5.f = v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(-4294967295);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1(-4294967295);
FuzzerInjectionPoint(12);
gc();