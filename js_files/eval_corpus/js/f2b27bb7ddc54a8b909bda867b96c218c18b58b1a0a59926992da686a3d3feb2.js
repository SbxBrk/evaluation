
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -58227;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    try { Math(); } catch (e) {}
FuzzerInjectionPoint(4);
    v0++;
FuzzerInjectionPoint(5);
    function f5() {
FuzzerInjectionPoint(6);
        return f5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    [f5,[33178,-1538714954,-536870912,288788482,-4096]];
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);