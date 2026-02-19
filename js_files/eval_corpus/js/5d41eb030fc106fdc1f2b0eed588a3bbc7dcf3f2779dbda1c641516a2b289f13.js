
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let i3 = (() => {
FuzzerInjectionPoint(3);
            let v1 = 0;
FuzzerInjectionPoint(4);
            v1--;
FuzzerInjectionPoint(5);
            return v1;
FuzzerInjectionPoint(6);
        })();

        i3;

        ) {
FuzzerInjectionPoint(9);
        i3 %= i3;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();