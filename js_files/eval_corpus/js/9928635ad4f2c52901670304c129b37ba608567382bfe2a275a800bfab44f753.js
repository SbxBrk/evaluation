
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    return 9007199254740992n + F0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Number[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(8);
Number.parseInt(Number, 16);
FuzzerInjectionPoint(9);