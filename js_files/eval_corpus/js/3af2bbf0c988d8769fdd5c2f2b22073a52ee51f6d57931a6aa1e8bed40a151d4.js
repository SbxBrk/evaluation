
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = ("63515").constructor.fromCodePoint("63515");
FuzzerInjectionPoint(3);
    const v4 = v3.match(v3);
FuzzerInjectionPoint(4);
    try { new BigInt64Array(v4); } catch (e) {}
FuzzerInjectionPoint(5);
    return BigInt64Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0.call(f0, f0, f0, f0);
FuzzerInjectionPoint(8);