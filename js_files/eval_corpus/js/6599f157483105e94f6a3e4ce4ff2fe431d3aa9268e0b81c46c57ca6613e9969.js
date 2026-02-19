
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
F0[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
    return 9007199254740992n + F0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Number[Symbol.toPrimitive] = f10;
FuzzerInjectionPoint(12);
Number.parseInt(Number, 16);
FuzzerInjectionPoint(13);