
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = new Int8Array();
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
        const v8 = v6.length;
FuzzerInjectionPoint(5);
        Float64Array[v8] += v8;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f7();
FuzzerInjectionPoint(8);
    f7();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);