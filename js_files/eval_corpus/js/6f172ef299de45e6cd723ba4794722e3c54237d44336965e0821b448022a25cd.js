
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let i3 = 0, i4 = 10;

        (() => {
FuzzerInjectionPoint(4);
            i4 !== i3;
FuzzerInjectionPoint(5);
            function f6() {
FuzzerInjectionPoint(6);
                return f6;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            return i3;
FuzzerInjectionPoint(9);
        })();

        ) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0.apply();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();