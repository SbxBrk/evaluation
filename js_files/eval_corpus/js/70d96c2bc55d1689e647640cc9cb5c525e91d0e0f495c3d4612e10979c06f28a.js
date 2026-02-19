
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    return a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f8(a9, a10) {
FuzzerInjectionPoint(6);
    v2.unregister(f3);
FuzzerInjectionPoint(7);
    return a9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
BigInt64Array.valueOf = f8;
FuzzerInjectionPoint(10);
1 + BigInt64Array;
FuzzerInjectionPoint(11);