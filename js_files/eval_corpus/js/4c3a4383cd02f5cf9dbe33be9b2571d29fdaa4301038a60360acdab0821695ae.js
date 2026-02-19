
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v6 = {

        valueOf(a2) {
FuzzerInjectionPoint(4);
            for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
                return Array;
FuzzerInjectionPoint(6);
                function f5() {
FuzzerInjectionPoint(7);
                    return f5;
FuzzerInjectionPoint(8);
                }
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return a2;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    const v7 = v6.valueOf(f0);
FuzzerInjectionPoint(14);
    v6.valueOf(f0);
FuzzerInjectionPoint(15);
    return v7;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();