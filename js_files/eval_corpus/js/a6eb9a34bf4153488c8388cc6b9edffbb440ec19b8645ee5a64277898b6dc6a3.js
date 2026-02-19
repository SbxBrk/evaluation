
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 128;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    for (let i6 = 0; i6 < 3; i6++) {
FuzzerInjectionPoint(4);
        v0 <<= i6;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
    return v0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(10);
    f1();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);