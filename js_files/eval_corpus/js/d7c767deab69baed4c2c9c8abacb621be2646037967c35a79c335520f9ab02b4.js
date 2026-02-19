
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = WeakMap.toString(); } catch (e) {}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    "xvnXh" == v1;
FuzzerInjectionPoint(5);
    ("xvnXh")[19];
FuzzerInjectionPoint(6);
    return WeakMap;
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