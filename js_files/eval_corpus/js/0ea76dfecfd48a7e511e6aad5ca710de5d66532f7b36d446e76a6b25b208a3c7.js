
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let i3 = 0, i4 = 10;

        (() => {
FuzzerInjectionPoint(4);
            Math.g = Math;
FuzzerInjectionPoint(5);
            const v6 = Math.atanh(i3);
FuzzerInjectionPoint(6);
            const t2 = (1790).constructor;
FuzzerInjectionPoint(7);
            new t2(1790, v6);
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
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();