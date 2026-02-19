
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = {

        __proto__: this,

        valueOf(a3, a4) {
FuzzerInjectionPoint(5);
            super.a;
FuzzerInjectionPoint(6);
            return f1;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v6.valueOf();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();