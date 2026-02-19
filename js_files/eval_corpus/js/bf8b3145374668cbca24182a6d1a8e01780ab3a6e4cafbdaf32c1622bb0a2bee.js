
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    a4.e = a4;
FuzzerInjectionPoint(3);
    return a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    return 4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f7(a8) {
FuzzerInjectionPoint(9);
    /o(?:a?)+/ugiy;
FuzzerInjectionPoint(10);
    return a8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(f2, "e", { configurable: true, enumerable: true, get: f6, set: f7 });
FuzzerInjectionPoint(13);
f2(4, f2);
FuzzerInjectionPoint(14);
const v11 = f2(Int32Array, Int32Array);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2(f2, v11);
FuzzerInjectionPoint(17);