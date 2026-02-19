
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v5 = {

        f: a2,

        [-4294967295](a4) {
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    v5[65536] = v5;
FuzzerInjectionPoint(8);
    v5.f = v5;
FuzzerInjectionPoint(9);
    v5[65536] = v5;
FuzzerInjectionPoint(10);
    return v5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(-4294967295);
FuzzerInjectionPoint(13);
const v7 = f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1(v7);