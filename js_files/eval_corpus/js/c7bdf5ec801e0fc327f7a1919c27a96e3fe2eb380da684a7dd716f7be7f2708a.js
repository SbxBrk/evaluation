
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(3916);
FuzzerInjectionPoint(2);
const v4 = v3.slice(Set, Set);
FuzzerInjectionPoint(3);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
    const v9 = v3[185];
FuzzerInjectionPoint(5);
    v4[v9];
FuzzerInjectionPoint(6);
    return v9;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5(f5, 3916, f5);
FuzzerInjectionPoint(9);
f5();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
f5(f5, 3916, v3);
FuzzerInjectionPoint(12);