
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        const v5 = {

            set g(a4) {
FuzzerInjectionPoint(5);
            },

        };
FuzzerInjectionPoint(7);
        const v7 = Symbol.match;
FuzzerInjectionPoint(8);
        v5[v7];
FuzzerInjectionPoint(9);
        return v7;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f1();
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