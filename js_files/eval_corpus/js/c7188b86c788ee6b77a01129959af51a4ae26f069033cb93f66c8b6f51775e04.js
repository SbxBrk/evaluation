
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Int32Array.toLocaleString(Int32Array, Int32Array, Int32Array, Int32Array);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = {};
FuzzerInjectionPoint(4);
    v4.f = undefined;
FuzzerInjectionPoint(5);
    for (const v5 in v4) {
FuzzerInjectionPoint(6);
        v5 == v2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return undefined;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f3.prototype;
FuzzerInjectionPoint(11);
v7.constructor(Int32Array, v2, v7, v7, f3);
FuzzerInjectionPoint(12);
v7.constructor();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);