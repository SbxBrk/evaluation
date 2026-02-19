
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return -2.220446049250313e-16;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
BigInt64Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(5);
constructor().escape(BigInt64Array);
FuzzerInjectionPoint(6);