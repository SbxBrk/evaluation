
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v5 = {

        f: a2,

        ["4"](a4) {
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    v5.f = v5;
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1("4");
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();