
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float64Array = 912607071;
FuzzerInjectionPoint(2);
let v2 = 1236;
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    v2 |= Float64Array;
FuzzerInjectionPoint(5);
    try { a5(); } catch (e) {}
FuzzerInjectionPoint(6);
    return 912607071;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(f3, f3);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);