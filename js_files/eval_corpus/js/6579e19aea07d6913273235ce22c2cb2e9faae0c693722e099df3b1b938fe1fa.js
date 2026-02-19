
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    ([33178,-1538714954,-536870912,288788482,-4096]).indexOf.call(16n);
FuzzerInjectionPoint(3);
    return 16n;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0(f0);
FuzzerInjectionPoint(6);
f0();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0(f0);
FuzzerInjectionPoint(9);