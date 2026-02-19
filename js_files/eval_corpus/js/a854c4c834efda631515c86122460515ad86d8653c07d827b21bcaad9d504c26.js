
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(1254);
FuzzerInjectionPoint(2);
for (const v4 of v3) {
FuzzerInjectionPoint(3);
    v4 << WeakSet;
FuzzerInjectionPoint(4);
    const v7 = new Float64Array(v4, v4, 1254);
FuzzerInjectionPoint(5);
    const v11 = 536870889n + 536870889n;
FuzzerInjectionPoint(6);
    function F12(a14, a15, a16) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        a16(Uint32Array, v11, 257, a16, v7);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);