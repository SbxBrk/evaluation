
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = ([536870912,4])[1];
FuzzerInjectionPoint(3);
    const v4 = v3 | v3;
FuzzerInjectionPoint(4);
    for (const v6 in {}) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Date * v4;
FuzzerInjectionPoint(7);
    return Date;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);