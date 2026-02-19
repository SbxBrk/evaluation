
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    return BigInt64Array;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(BigInt64Array, "includes", { configurable: true, enumerable: true, get: f1, set: f2 });
FuzzerInjectionPoint(8);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(9);
    const v8 = { __proto__: BigInt64Array };
FuzzerInjectionPoint(10);
    try { v8.includes(f4, a7, v8, v8); } catch (e) {}
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4(BigInt64Array, f4(), BigInt64Array);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);