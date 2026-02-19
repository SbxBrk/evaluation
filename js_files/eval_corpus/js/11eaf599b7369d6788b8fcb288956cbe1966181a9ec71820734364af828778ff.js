
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    return JSON;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = new F2();
FuzzerInjectionPoint(7);
v8.stringify(-9223372036854775808, v0, -9223372036854775808);
FuzzerInjectionPoint(8);