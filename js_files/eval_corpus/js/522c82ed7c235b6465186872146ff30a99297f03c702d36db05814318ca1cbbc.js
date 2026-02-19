
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v7 = Math.log(257);
FuzzerInjectionPoint(3);
    return ("-32918").indexOf(v7 >>> v7);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2(257, "-32918", f2());
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);