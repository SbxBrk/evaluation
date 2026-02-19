
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    c = Uint16Array - a3;
FuzzerInjectionPoint(3);
    return ("pop").substring(c, ..."pop", ..."-7");
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2(Uint16Array);
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);