
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let i4 = 0;

        (() => {
FuzzerInjectionPoint(4);
            const v6 = i4 < 4;
FuzzerInjectionPoint(5);
            !v6;
FuzzerInjectionPoint(6);
            return v6;
FuzzerInjectionPoint(7);
        })();

        i4++) {
FuzzerInjectionPoint(9);
        i4 + i4;
FuzzerInjectionPoint(10);
        const v12 = [a2];
FuzzerInjectionPoint(11);
        [v12,f0,v12];
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return a2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();