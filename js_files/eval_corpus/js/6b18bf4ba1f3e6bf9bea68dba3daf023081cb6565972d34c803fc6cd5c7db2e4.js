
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
        const v15 = new Int32Array(v14, a3);
FuzzerInjectionPoint(6);
        v15.set(v9);
FuzzerInjectionPoint(7);
        return a5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(a4, "d", { set: f6 });
FuzzerInjectionPoint(10);
    a4.d = a5;
FuzzerInjectionPoint(11);
    return f2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2(4, f2);
FuzzerInjectionPoint(14);