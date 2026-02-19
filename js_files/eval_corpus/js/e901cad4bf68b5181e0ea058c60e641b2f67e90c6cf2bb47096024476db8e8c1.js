
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = -6.781424361430924;
FuzzerInjectionPoint(3);
    const v3 = v2++;
FuzzerInjectionPoint(4);
    const v5 = {

        0: v2,

        get e() {
FuzzerInjectionPoint(7);
            return v3;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v5 instanceof TypeError;
FuzzerInjectionPoint(11);
    return v2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();