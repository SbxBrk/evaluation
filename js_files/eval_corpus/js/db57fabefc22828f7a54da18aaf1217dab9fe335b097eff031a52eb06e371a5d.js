
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
            class C6 {

            }
FuzzerInjectionPoint(6);
            const v7 = new C6();
FuzzerInjectionPoint(7);
            const v8 = v7.constructor;
FuzzerInjectionPoint(8);
            ([-1000000.0]).reduceRight(v8);
FuzzerInjectionPoint(9);
            return f0;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f2(f0, f0, f2);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();