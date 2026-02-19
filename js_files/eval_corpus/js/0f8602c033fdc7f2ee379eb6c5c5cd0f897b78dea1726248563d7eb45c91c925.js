
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return 186;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
F0[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(8);
JSON.stringify(JSON.rawJSON(F0));
FuzzerInjectionPoint(9);