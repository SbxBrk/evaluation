
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v8 = new ArrayBuffer(6, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(4);
    const v10 = new DataView(v8);
FuzzerInjectionPoint(5);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(6);
        ({ value: v10 }).value.byteOffset;
FuzzerInjectionPoint(7);
        return v8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f11();
FuzzerInjectionPoint(10);
    f11(v10, ArrayBuffer, this);
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(12);
    f11();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F0();
FuzzerInjectionPoint(15);