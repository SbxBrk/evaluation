
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v8 = new Int8Array();
FuzzerInjectionPoint(4);
    function f9() {
FuzzerInjectionPoint(5);
        const v10 = v8.length;
FuzzerInjectionPoint(6);
        Float64Array[v10] += v10;
FuzzerInjectionPoint(7);
        return f2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f9();
FuzzerInjectionPoint(10);
    f9();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);