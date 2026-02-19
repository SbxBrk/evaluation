
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v11 = {

        set a(a4) {
FuzzerInjectionPoint(4);
        },

        n(a6, a7, a8, a9) {
FuzzerInjectionPoint(6);
            return 8;
FuzzerInjectionPoint(7);
        },

        [1]: 8,

        get a() {
FuzzerInjectionPoint(10);
            return this;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v11.a;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();