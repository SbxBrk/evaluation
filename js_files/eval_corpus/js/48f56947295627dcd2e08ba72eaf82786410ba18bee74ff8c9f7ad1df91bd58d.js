
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v7 = {

        ["4"](a6) {

        },

    };
FuzzerInjectionPoint(6);
    v7.f = v7;
FuzzerInjectionPoint(7);
    const t6 = -4294967295;
FuzzerInjectionPoint(8);
    t6[65536] = BigUint64Array;
FuzzerInjectionPoint(9);
    return v7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3(-4294967295);
FuzzerInjectionPoint(12);
f3(f3);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
f3("4");