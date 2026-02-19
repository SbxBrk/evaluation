
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 14;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    let v4 = -f2;
FuzzerInjectionPoint(6);
    v4 &= 14;
FuzzerInjectionPoint(7);
    const v5 = [503.8055372268486,7.589397287671613,697449.6978072859,-4.0];
FuzzerInjectionPoint(8);
    Object.defineProperty(v5, 2895088450, { enumerable: true, get: Date });
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);