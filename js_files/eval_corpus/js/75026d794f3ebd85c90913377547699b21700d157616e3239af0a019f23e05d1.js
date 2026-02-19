
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [268435441,268435441,268435441];
FuzzerInjectionPoint(2);
function F2() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    v1[201] >>= 268435441;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = new F2();
FuzzerInjectionPoint(7);
function f6() {
FuzzerInjectionPoint(8);
    return v4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
JSON.parse(JSON.stringify(v1), f6);
FuzzerInjectionPoint(11);