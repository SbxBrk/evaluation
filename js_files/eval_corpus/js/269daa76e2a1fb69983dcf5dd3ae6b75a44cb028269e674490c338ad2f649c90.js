
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        for (let i4 = 0, i5 = 10;

            (() => {
FuzzerInjectionPoint(5);
                Math.b = Math;
FuzzerInjectionPoint(6);
                const v7 = Math.sinh(i4);
FuzzerInjectionPoint(7);
                v7 - v7;
FuzzerInjectionPoint(8);
                return i4;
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
    f1();
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();