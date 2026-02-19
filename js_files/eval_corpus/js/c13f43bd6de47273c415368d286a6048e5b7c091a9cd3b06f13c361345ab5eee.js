
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    f0();
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f4(a5) {
FuzzerInjectionPoint(9);
    return a5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(BigInt64Array, "includes", { configurable: true, enumerable: true, get: f2, set: f4 });
FuzzerInjectionPoint(12);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(13);
    const v10 = { __proto__: BigInt64Array };
FuzzerInjectionPoint(14);
    let v11;
FuzzerInjectionPoint(15);
    try { v11 = v10.includes(); } catch (e) {}
FuzzerInjectionPoint(16);
    return v11;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f6(f0, f4, f0);
FuzzerInjectionPoint(19);
f6(f4, BigInt64Array, BigInt64Array);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(21);
f6();
FuzzerInjectionPoint(22);