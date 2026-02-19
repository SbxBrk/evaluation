
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v9 = new SharedArrayBuffer(9, { maxByteLength: 1073741823 });
FuzzerInjectionPoint(4);
        const v11 = new BigInt64Array(v9);
FuzzerInjectionPoint(5);
        v11.length;
FuzzerInjectionPoint(6);
        return a2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try { f4(); } catch (e) {}
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);