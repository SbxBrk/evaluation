
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v6 = new ArrayBuffer(7, { maxByteLength: 16 });
FuzzerInjectionPoint(3);
    const v8 = new Uint8Array(v6);
FuzzerInjectionPoint(4);
    v8[2];
FuzzerInjectionPoint(5);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return Uint8Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0);
FuzzerInjectionPoint(10);
f0(f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);