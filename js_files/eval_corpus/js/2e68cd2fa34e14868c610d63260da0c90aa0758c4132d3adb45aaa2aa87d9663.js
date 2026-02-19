
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    const v5 = 3 < Array ? 3 : Array;
FuzzerInjectionPoint(3);
    let v6 = 10;
FuzzerInjectionPoint(4);
    for (;

        (() => {
FuzzerInjectionPoint(6);
            Uint32Array[4] = v5;
FuzzerInjectionPoint(7);
            return v6--;
FuzzerInjectionPoint(8);
        })();

        ) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();