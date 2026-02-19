
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v9 = {

        m(a7, a8) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    const v10 = v9.m(v9, a4, 64, 64, a4);
FuzzerInjectionPoint(7);
    typeof a4 === "object";
FuzzerInjectionPoint(8);
    v10 != 64;
FuzzerInjectionPoint(9);
    Symbol[3866] &= a5;
FuzzerInjectionPoint(10);
    return 64;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(Symbol, f2, f2());
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();