
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        v2++;
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
        const t0 = -2444n;
FuzzerInjectionPoint(6);
        t0(-2444n, -2444n, f1, Int32Array, f1);
FuzzerInjectionPoint(7);
        } catch (e) {}
FuzzerInjectionPoint(8);
        const v10 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(9);
        const v11 = { d: v2 };
FuzzerInjectionPoint(10);
        const v12 = new Int32Array(v10);
FuzzerInjectionPoint(11);
        v12.lastIndexOf(v12, 257);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return Int32Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);