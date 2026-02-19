
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(9);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new Proxy(v2, { getOwnPropertyDescriptor: f3 });
FuzzerInjectionPoint(5);
for (const v7 in v6) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);