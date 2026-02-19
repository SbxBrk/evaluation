
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
function* f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(4);
    f2(a3, a5, a4, a5);
FuzzerInjectionPoint(5);
    const v11 = new Uint8ClampedArray(1254);
FuzzerInjectionPoint(6);
    for (const v12 of v11) {
FuzzerInjectionPoint(7);
        v12 << WeakSet;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v0 = -2.220446049250313e-16;
FuzzerInjectionPoint(10);
    return f2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(-2.220446049250313e-16, -2.220446049250313e-16, -2.220446049250313e-16, v0).toArray();
FuzzerInjectionPoint(13);