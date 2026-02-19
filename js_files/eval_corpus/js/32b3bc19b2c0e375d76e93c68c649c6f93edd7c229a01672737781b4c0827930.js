
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        const v6 = {

            __proto__: f1,

            o(a4, a5) {
FuzzerInjectionPoint(6);
                return a2;
FuzzerInjectionPoint(7);
            },

        };
FuzzerInjectionPoint(9);
        return f1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f1();
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();