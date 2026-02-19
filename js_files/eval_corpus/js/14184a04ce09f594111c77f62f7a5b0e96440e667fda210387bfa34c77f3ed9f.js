
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v5 = Uint8Array[809];
FuzzerInjectionPoint(3);
    Uint16Array.__proto__ = Uint8Array;
FuzzerInjectionPoint(4);
    return v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f3();
FuzzerInjectionPoint(7);
f3(Uint16Array);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
({}).constructor.freeze(Uint8Array);
FuzzerInjectionPoint(10);
f3(v6);
FuzzerInjectionPoint(11);