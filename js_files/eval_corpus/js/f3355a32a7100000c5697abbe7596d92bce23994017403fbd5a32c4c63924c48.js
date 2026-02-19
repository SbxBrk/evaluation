
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v6 = Array(122);
FuzzerInjectionPoint(3);
    v6[85] = a4;
FuzzerInjectionPoint(4);
    v6.concat();
FuzzerInjectionPoint(5);
    a4.toString = Array;
FuzzerInjectionPoint(6);
    return 122;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(Uint8Array);
FuzzerInjectionPoint(9);
f3(f3);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(1024);
FuzzerInjectionPoint(12);