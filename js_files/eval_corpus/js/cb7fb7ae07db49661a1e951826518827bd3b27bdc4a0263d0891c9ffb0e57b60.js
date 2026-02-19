
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
(4294967296).toString(16);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    let v7 = Math.expm1(-1024);
FuzzerInjectionPoint(4);
    v7--;
FuzzerInjectionPoint(5);
    let v9 = Math.log10(v7);
FuzzerInjectionPoint(6);
    v9++;
FuzzerInjectionPoint(7);
    return v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(4294967296);
FuzzerInjectionPoint(10);
f3(4294967296);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);