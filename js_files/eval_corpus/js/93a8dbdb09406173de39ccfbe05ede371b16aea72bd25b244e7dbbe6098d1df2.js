
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
const v2 = v1.entries();
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    const t3 = ({}).constructor;
FuzzerInjectionPoint(5);
    t3(v2);
FuzzerInjectionPoint(6);
    return a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
const v11 = f3();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(Map, Map, v11);
FuzzerInjectionPoint(12);