
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    Symbol.valueOf = Symbol;
FuzzerInjectionPoint(3);
    const v2 = Symbol.dispose;
FuzzerInjectionPoint(4);
    function f3(a4) {
FuzzerInjectionPoint(5);
        return a4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Symbol[Symbol] = f3;
FuzzerInjectionPoint(8);
    const v5 = v2.description;
FuzzerInjectionPoint(9);
    const v7 = {

        [v2]() {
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
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();