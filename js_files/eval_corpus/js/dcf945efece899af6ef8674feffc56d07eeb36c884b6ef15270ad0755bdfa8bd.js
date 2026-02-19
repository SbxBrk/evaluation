
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(2);
    BigUint64Array.__defineGetter__(v1, BigUint64Array);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
try { new Int16Array(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(5);