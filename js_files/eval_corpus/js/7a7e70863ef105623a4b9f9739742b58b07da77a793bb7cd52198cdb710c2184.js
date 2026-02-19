
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 10;
FuzzerInjectionPoint(3);
    for (;

        (() => {
FuzzerInjectionPoint(5);
            const v2 = v1--;
FuzzerInjectionPoint(6);
            new Float32Array();
FuzzerInjectionPoint(7);
            return v2;
FuzzerInjectionPoint(8);
        })();

        ) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v1;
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