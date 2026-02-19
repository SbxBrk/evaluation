
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (const v3 in [33178,-1538714954,-536870912,288788482,-4096]) {
FuzzerInjectionPoint(3);
        Array[v3];
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);