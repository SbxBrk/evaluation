
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v3 = -2.0;
FuzzerInjectionPoint(3);
    const v4 = -162957210 * v3;
FuzzerInjectionPoint(4);
    ++v3 >> 10;
FuzzerInjectionPoint(5);
    return v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);