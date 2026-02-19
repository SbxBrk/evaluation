
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        h: -6.781424361430924,

        0: -6.781424361430924,

        f: -6.781424361430924,

        [-6.781424361430924]: -6.781424361430924,

        1: -1000.0,

        __proto__: "unscopables",

        h: -1000.0,

        get e() {
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v5;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();