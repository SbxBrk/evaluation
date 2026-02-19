
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    let v6 = 82 >>> a3;
FuzzerInjectionPoint(3);
    v6--;
FuzzerInjectionPoint(4);
    return Uint32Array >>> Math.min(9007199254740991, v6);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(82, f2, f2);
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(Uint32Array, 82, 82);
FuzzerInjectionPoint(10);