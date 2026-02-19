
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    let v7 = Uint16Array.length + -61611;
FuzzerInjectionPoint(3);
    v7++;
FuzzerInjectionPoint(4);
    v7 + v7;
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(-61611, f2, Uint16Array);
FuzzerInjectionPoint(8);
f2(-61611, f2, Uint16Array);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(Uint16Array, f2, -61611);
FuzzerInjectionPoint(11);