
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 24597n << 24597n;
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    Object.defineProperty(Date, v1, { writable: true, configurable: true, get: f4 });
FuzzerInjectionPoint(4);
    return 128;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7(a8) {
FuzzerInjectionPoint(7);
    const v10 = new BigUint64Array(128, 128, a8);
FuzzerInjectionPoint(8);
    v10.toString = f4;
FuzzerInjectionPoint(9);
    try { v10.fill(v10); } catch (e) {}
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Float64Array[Symbol.toPrimitive] = f7;
FuzzerInjectionPoint(12);
const v14 = { [Float64Array]: 128 };
FuzzerInjectionPoint(13);