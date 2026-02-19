
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Symbol.match;
FuzzerInjectionPoint(3);
    class C3 {

    }
FuzzerInjectionPoint(5);
    v2 == v2;
FuzzerInjectionPoint(6);
    function f5() {
FuzzerInjectionPoint(7);
        const v7 = {

            [v2]() {
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
        return v2;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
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