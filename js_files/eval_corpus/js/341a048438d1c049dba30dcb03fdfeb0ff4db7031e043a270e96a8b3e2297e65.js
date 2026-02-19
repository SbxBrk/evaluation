
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = {

        0: -6.781424361430924,

        [-6.781424361430924]: -6.781424361430924,

        get e() {
FuzzerInjectionPoint(6);
            return this;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    const v4 = v3[1];
FuzzerInjectionPoint(10);
    v3[1];
FuzzerInjectionPoint(11);
    return v4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();