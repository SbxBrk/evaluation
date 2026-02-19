
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(3354);
FuzzerInjectionPoint(2);
const v4 = new BigUint64Array(3354, 3354, 3354);
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    const v7 = v4.length;
FuzzerInjectionPoint(5);
    const v8 = v2.copyWithin(-50997, 3354, v7);
FuzzerInjectionPoint(6);
    let v9;
FuzzerInjectionPoint(7);
    try { v9 = v8.sort(v7); } catch (e) {}
FuzzerInjectionPoint(8);
    return v9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);
f6();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);