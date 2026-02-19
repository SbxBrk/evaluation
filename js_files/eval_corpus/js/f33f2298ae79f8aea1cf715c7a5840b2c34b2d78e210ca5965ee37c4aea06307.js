
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v5 = {

        __proto__: null,

        n() {
FuzzerInjectionPoint(5);
            super.b;
FuzzerInjectionPoint(6);
            return a1;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    try { v5.n(); } catch (e) {}
FuzzerInjectionPoint(10);
    return a1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0(f0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();