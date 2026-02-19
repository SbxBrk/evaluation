
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return a1 < a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    return ("63515").constructor.fromCodePoint("63515");
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(8);
f0(f0);
FuzzerInjectionPoint(9);