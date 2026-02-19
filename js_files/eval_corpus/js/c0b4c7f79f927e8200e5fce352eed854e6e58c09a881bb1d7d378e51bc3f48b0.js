
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(f3, "toString", { writable: true, configurable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(8);
function f7(a8) {
FuzzerInjectionPoint(9);
    a8.toString = Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Array[f7(Uint8Array)] = f7(f7);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(13);
f7(1024);
FuzzerInjectionPoint(14);