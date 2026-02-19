
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = v1.length;
FuzzerInjectionPoint(4);
    try { Float32Array.concat(Float32Array, v3, v1, Float32Array, f2); } catch (e) {}
FuzzerInjectionPoint(5);
    v3 >> v3;
FuzzerInjectionPoint(6);
    return BigUint64Array;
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