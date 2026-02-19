
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = {};
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    const v7 = {

        0: -6.781424361430924,

        get e() {
FuzzerInjectionPoint(9);
            return TypeError;
FuzzerInjectionPoint(10);
        },

        e: -6.781424361430924,

        4096: v2,

        d: F0,

    };
FuzzerInjectionPoint(15);
    v7 instanceof TypeError;
FuzzerInjectionPoint(16);
    return F0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
f4();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(21);
f4();