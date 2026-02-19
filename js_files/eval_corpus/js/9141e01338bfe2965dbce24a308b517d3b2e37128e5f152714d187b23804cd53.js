
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v7 = {

        __proto__: a2,

        valueOf(a4, a5) {
FuzzerInjectionPoint(5);
            super.a;
FuzzerInjectionPoint(6);
            return a4;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v7.valueOf();
FuzzerInjectionPoint(10);
    return v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1(Math);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1(Math);