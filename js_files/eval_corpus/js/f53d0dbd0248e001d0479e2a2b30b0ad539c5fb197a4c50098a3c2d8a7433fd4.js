
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array();
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    function f5(a6) {
FuzzerInjectionPoint(4);
        a6 = a4;
FuzzerInjectionPoint(5);
        return v2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f7(a8, a9) {
FuzzerInjectionPoint(8);
        v2[arguments] &= -1e-15;
FuzzerInjectionPoint(9);
        return a9;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    new Promise(f7);
FuzzerInjectionPoint(12);
    return a4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3(-1e-15);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);