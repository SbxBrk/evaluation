
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        const v9 = {

            __proto__: a4,

            valueOf(a6, a7) {
FuzzerInjectionPoint(6);
                return super.a;
FuzzerInjectionPoint(7);
            },

        };
FuzzerInjectionPoint(9);
        return v9.valueOf(v9, v9, v9, Set);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f3();
FuzzerInjectionPoint(12);
    f3(Math);
FuzzerInjectionPoint(13);
    return f3(Set);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();