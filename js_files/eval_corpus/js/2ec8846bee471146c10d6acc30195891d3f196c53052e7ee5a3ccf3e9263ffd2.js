
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    a7 !== a7;
FuzzerInjectionPoint(3);
    const v15 = {

        m(a11, a12, a13) {
FuzzerInjectionPoint(5);
            return [Float32Array,a11,a12,a5,a7];
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return v15;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(65537n, -268435456n, WeakMap);
FuzzerInjectionPoint(11);
%PrepareFunctionForOptimization(f4);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(13);
f4();