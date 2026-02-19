
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6() {
FuzzerInjectionPoint(2);
    const v9 = ("symbol").codePointAt("symbol");
FuzzerInjectionPoint(3);
    v9 ^ v9;
FuzzerInjectionPoint(4);
    const v11 = Symbol.match;
FuzzerInjectionPoint(5);
    v11 == v11;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f6();
FuzzerInjectionPoint(8);
f6();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);