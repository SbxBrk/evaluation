
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v8 = {

        p(a2, a3) {
FuzzerInjectionPoint(4);
            (9007199254740992n + (9007199254740992n * 9007199254740992n)) <= a2;
FuzzerInjectionPoint(5);
            return 9007199254740992n;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v8["p"]();
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(14);
v11();