
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Symbol.for();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v5 = ({ a: -4294967295 }).a;
FuzzerInjectionPoint(4);
    const v6 = v5 > v5;
FuzzerInjectionPoint(5);
    v6 || v6;
FuzzerInjectionPoint(6);
    return Symbol;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);