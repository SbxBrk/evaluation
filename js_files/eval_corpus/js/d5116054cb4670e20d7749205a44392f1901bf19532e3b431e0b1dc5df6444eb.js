
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        const v6 = new Int8Array();
FuzzerInjectionPoint(4);
        function f7() {
FuzzerInjectionPoint(5);
            const v8 = v6.length;
FuzzerInjectionPoint(6);
            Float64Array[v8] += v8;
FuzzerInjectionPoint(7);
            return v8;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f7();
FuzzerInjectionPoint(10);
        f7();
FuzzerInjectionPoint(11);
        return Int8Array;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f1(Float64Array, f1, Float64Array);
FuzzerInjectionPoint(14);
    f1();
FuzzerInjectionPoint(15);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
    f1();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
0 < 9;
FuzzerInjectionPoint(19);