
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [536870912,4];
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        typeof growable === "TeAz";
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v2;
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