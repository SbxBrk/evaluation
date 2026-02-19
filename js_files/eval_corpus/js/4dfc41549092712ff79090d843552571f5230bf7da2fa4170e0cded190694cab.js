
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = new Int32Array(3069);
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
        f1 >>> v5[v7];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);
f6();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);