
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const t1 = constructor(a2, constructor, f0, 9452n, a1).Intl.NumberFormat;
FuzzerInjectionPoint(3);
    return t1().formatRange(9452n, -712962336n);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v13 = new Uint8Array(255);
FuzzerInjectionPoint(6);
v13.find(f0);
FuzzerInjectionPoint(7);