
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2012;
FuzzerInjectionPoint(2);
function f5(a6) {
FuzzerInjectionPoint(3);
    Uint8Array[809];
FuzzerInjectionPoint(4);
    v0 -= 10;
FuzzerInjectionPoint(5);
    Uint16Array.__proto__ = Uint8Array;
FuzzerInjectionPoint(6);
    return 10;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f5(10);
FuzzerInjectionPoint(9);
f5(Uint8Array);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);