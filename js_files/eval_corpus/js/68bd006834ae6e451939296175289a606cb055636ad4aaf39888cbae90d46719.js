
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        for (let i5 = 0, i6 = 10;

            (() => {
FuzzerInjectionPoint(5);
                new SharedArrayBuffer();
FuzzerInjectionPoint(6);
                return i6 - i6;
FuzzerInjectionPoint(7);
            })();

            ) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return f0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v14 = f1(f1);
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
    return v14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0.apply();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();