
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2,-13,-2147483649,-2147483647];
FuzzerInjectionPoint(2);
function F2(a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v7 = `toString${-3.0}string${-4}R5CK`;
FuzzerInjectionPoint(5);
    v7.localeCompare(v7, v7, v0);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F2();
FuzzerInjectionPoint(8);