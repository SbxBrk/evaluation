
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Uint16Array.prototype;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v1.length;
FuzzerInjectionPoint(5);
    } catch(e5) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);