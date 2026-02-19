
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let [i4, i5] = (() => {
FuzzerInjectionPoint(3);
            let v2 = 10;
FuzzerInjectionPoint(4);
            v2--;
FuzzerInjectionPoint(5);
            return [0, v2];
FuzzerInjectionPoint(6);
        })();

        (() => {
FuzzerInjectionPoint(8);
            function f6() {
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            f6();
FuzzerInjectionPoint(11);
            return i4;
FuzzerInjectionPoint(12);
        })();

        ) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0().apply();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();