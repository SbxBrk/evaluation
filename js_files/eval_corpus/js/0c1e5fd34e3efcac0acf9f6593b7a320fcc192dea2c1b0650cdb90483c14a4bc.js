
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(2);
    const v4 = [v2,-2147483647n];
FuzzerInjectionPoint(3);
    Reflect.apply(BigInt.asIntN, BigInt, v4);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);