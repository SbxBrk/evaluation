
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let [i5, i6] = (() => {
FuzzerInjectionPoint(3);
            const v3 = {};
FuzzerInjectionPoint(4);
            return [0, 10];
FuzzerInjectionPoint(5);
        })();

        i6 !== i6, Float32Array !== i5, i5;

        ) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();