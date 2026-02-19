
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    (typeof (undefined ^ Int8Array) === "number") ^ undefined;
FuzzerInjectionPoint(3);
    return undefined;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(Int8Array);
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);