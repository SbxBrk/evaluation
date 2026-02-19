
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        816: -9223372036854775808,

        get d() {
FuzzerInjectionPoint(5);
            return -1000000000000.0;
FuzzerInjectionPoint(6);
        },

        __proto__: -1000000000000.0,

    };
FuzzerInjectionPoint(9);
    return v4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();