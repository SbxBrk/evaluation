
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f6(a7) {
FuzzerInjectionPoint(3);
        const v9 = Int32Array.from("oOzdO");
FuzzerInjectionPoint(4);
        const v14 = new SharedArrayBuffer(3936, { maxByteLength: 1064247757 });
FuzzerInjectionPoint(5);
        const v15 = new Int32Array(v14);
FuzzerInjectionPoint(6);
        v15.set(v9);
FuzzerInjectionPoint(7);
        new Uint8Array(1);
FuzzerInjectionPoint(8);
        return SharedArrayBuffer;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    Object.defineProperty(a4, "d", { set: f6 });
FuzzerInjectionPoint(11);
    a4.d = a5;
FuzzerInjectionPoint(12);
    return f2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2(4, f2);
FuzzerInjectionPoint(15);
f2(Int32Array, Int32Array);
FuzzerInjectionPoint(16);