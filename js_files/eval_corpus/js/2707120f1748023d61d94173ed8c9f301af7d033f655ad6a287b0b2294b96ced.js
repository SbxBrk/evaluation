
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = JSON.stringify;
FuzzerInjectionPoint(3);
    return v6(undefined, v6);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
BigInt64Array.toString = f1;
FuzzerInjectionPoint(6);
JSON.rawJSON(BigInt64Array);
FuzzerInjectionPoint(7);