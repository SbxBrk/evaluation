
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Int8Array();
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        const v8 = v6.length;
FuzzerInjectionPoint(5);
        Float64Array[v8] += v8;
FuzzerInjectionPoint(6);
        return v8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f7();
FuzzerInjectionPoint(9);
    return f7();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0(f0, f0, f0);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);