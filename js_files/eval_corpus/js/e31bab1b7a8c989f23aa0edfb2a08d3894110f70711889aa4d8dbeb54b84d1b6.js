
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let i3 = 0, i4 = 10;

        (() => {
FuzzerInjectionPoint(4);
            9007199254740990n | 9007199254740990n;
FuzzerInjectionPoint(5);
            const v7 = i4 !== i4;
FuzzerInjectionPoint(6);
            v7 && v7;
FuzzerInjectionPoint(7);
            return i3;
FuzzerInjectionPoint(8);
        })();

        ) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();