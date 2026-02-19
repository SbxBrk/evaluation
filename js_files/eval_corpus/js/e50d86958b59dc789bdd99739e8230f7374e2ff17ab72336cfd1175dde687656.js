
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = 268435456;
FuzzerInjectionPoint(3);
    const v3 = v2--;
FuzzerInjectionPoint(4);
    v3 % v3;
FuzzerInjectionPoint(5);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v9 = f5();
FuzzerInjectionPoint(9);
    const v14 = {

        ["-2057276655"](a12) {
FuzzerInjectionPoint(11);
            f5(-19990, v2, v9);
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();