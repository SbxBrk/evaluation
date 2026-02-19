
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let [i4, i5] = (() => {
FuzzerInjectionPoint(3);
            4294967296 - 4294967296;
FuzzerInjectionPoint(4);
            return [0, 4294967296];
FuzzerInjectionPoint(5);
        })();

        (() => {
FuzzerInjectionPoint(7);
            const v6 = i4 !== i4;
FuzzerInjectionPoint(8);
            const v7 = v6 && v6;
FuzzerInjectionPoint(9);
            v7 && v7;
FuzzerInjectionPoint(10);
            return i4;
FuzzerInjectionPoint(11);
        })();

        ) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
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