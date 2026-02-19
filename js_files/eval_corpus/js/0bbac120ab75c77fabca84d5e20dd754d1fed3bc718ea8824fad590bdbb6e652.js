
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    Array.fromAsync().then(Uint8Array, Array);
FuzzerInjectionPoint(3);
    const v10 = new SharedArrayBuffer(64);
FuzzerInjectionPoint(4);
    const v12 = new DataView(v10);
FuzzerInjectionPoint(5);
    v12.getBigInt64();
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(f1, Uint8Array, Uint8Array);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);