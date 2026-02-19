
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    f5.bind(a4);
FuzzerInjectionPoint(5);
    function f8(a9, a10) {
FuzzerInjectionPoint(6);
        BigUint64Array[arguments] &= -1e-15;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { new Promise(-1082235207); } catch (e) {}
FuzzerInjectionPoint(9);
    new Promise(f8);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);