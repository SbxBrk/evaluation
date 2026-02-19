
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(9, 9, 9);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    v2[268435441] %= 9;
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3();
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);