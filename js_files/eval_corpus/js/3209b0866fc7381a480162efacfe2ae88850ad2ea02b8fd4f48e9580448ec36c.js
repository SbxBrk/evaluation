
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return 4096;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return f4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(f4, "toString", { writable: true, configurable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(8);
function f6() {
FuzzerInjectionPoint(9);
    const v7 = f4 - f4;
FuzzerInjectionPoint(10);
    v7 >>> v7;
FuzzerInjectionPoint(11);
    const v10 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(12);
    try { ("g").localeCompare("38559", "-8"); } catch (e) {}
FuzzerInjectionPoint(13);
    v10[v7];
FuzzerInjectionPoint(14);
    return "-8";
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);
f6();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(19);
f6();
FuzzerInjectionPoint(20);