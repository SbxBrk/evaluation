
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = new Int8Array(1354);
FuzzerInjectionPoint(3);
    let v4 = v3[921];
FuzzerInjectionPoint(4);
    return v4++;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);