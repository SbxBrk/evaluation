
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Symbol.match;
FuzzerInjectionPoint(3);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(4);
    class C7 {

        o(a9) {
FuzzerInjectionPoint(6);
            Float32Array.d = v6;
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    v6 == v6;
FuzzerInjectionPoint(10);
    return Float32Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(13);
    f1();
FuzzerInjectionPoint(14);
}