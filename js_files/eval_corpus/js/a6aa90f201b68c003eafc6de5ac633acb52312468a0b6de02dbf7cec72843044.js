
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 24597n << 24597n;
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    const v7 = new BigUint64Array(a5);
FuzzerInjectionPoint(4);
    let v8;
FuzzerInjectionPoint(5);
    try { v8 = v7.map(v1); } catch (e) {}
FuzzerInjectionPoint(6);
    return v8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Float64Array[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(9);
const v11 = { [Float64Array]: 128 };
FuzzerInjectionPoint(10);