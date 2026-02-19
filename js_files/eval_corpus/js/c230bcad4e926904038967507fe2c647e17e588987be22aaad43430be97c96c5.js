
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [f0];
FuzzerInjectionPoint(3);
    const v2 = {};
FuzzerInjectionPoint(4);
    const v4 = new Proxy(v1, v2);
FuzzerInjectionPoint(5);
    Object.defineProperty(v4, 4, { enumerable: true, value: v4 });
FuzzerInjectionPoint(6);
    v4.keys(f0, v1, v2, f0);
FuzzerInjectionPoint(7);
    return v4;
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