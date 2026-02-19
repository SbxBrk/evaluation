
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v4 = new Float32Array(Uint32Array);
FuzzerInjectionPoint(3);
    const v5 = [11,-46062,11,8402];
FuzzerInjectionPoint(4);
    const v7 = v5[3701] ?? v4;
FuzzerInjectionPoint(5);
    v7[2] = v7;
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);