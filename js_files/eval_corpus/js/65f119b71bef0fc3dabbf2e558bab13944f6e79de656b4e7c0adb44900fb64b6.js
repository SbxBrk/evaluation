
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.dispose;
FuzzerInjectionPoint(2);
const v2 = [744639.6578379937,-225.8649849530949,1000000000.0,-1000000000000.0,-8.034448854113121e+307,4.779701935717464,-628.3490855369989,4.0];
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        v1 | v2;
FuzzerInjectionPoint(6);
    } catch(e8) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3(v2, f3, v2);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);