
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    return Uint8ClampedArray;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    const v8 = new BigUint64Array(a6, 128, a6);
FuzzerInjectionPoint(6);
    v8.toString = f3;
FuzzerInjectionPoint(7);
    try { v8.fill(v8); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Float64Array[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(10);
const v12 = { [Float64Array]: 128 };
FuzzerInjectionPoint(11);