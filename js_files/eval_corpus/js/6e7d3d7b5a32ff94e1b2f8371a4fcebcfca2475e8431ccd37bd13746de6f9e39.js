
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2;
FuzzerInjectionPoint(3);
    try { v2 = new BigUint64Array(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        BigUint64Array.__defineGetter__(v3, BigUint64Array);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);