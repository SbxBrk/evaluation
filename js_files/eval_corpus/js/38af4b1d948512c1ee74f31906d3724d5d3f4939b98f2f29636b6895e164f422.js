
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = ([536870912,4])[1];
FuzzerInjectionPoint(3);
    const v3 = v2 * v2;
FuzzerInjectionPoint(4);
    Number();
FuzzerInjectionPoint(5);
    Number.isNaN(v3);
FuzzerInjectionPoint(6);
    return Number;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);