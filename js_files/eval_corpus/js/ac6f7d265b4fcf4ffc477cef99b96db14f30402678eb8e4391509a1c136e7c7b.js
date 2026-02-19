
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let i4 = 0, i5 = 10;

        (() => {
FuzzerInjectionPoint(4);
            const v6 = Float32Array !== i4;
FuzzerInjectionPoint(5);
            v6 && v6;
FuzzerInjectionPoint(6);
            return i4;
FuzzerInjectionPoint(7);
        })();

        ) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();