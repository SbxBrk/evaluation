
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
    Object.defineProperty(v1, 4, { writable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(4);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(5);
        v1[v2];
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);