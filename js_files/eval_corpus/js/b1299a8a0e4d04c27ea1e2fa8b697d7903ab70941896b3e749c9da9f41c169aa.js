
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = {

        m(a3) {
FuzzerInjectionPoint(4);
            return this;
FuzzerInjectionPoint(5);
        },

        ...a1,

    };
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(f0());