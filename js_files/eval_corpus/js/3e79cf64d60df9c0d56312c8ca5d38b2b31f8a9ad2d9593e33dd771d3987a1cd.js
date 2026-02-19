
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = ("pop").__proto__;
FuzzerInjectionPoint(3);
    const v8 = {

        __proto__: v3,

        valueOf(a5, a6) {
FuzzerInjectionPoint(6);
            super.a;
FuzzerInjectionPoint(7);
            return a1;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v8.valueOf();
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0());
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();