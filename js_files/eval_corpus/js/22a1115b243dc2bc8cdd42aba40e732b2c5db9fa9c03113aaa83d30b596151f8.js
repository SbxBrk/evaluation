
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(3);
            let v2 = undefined;
FuzzerInjectionPoint(4);
            let v3 = undefined;
FuzzerInjectionPoint(5);
            v2--;
FuzzerInjectionPoint(6);
            return [0, v3 = { f: v2 }];
FuzzerInjectionPoint(7);
        })();

        i7.f, i6;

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