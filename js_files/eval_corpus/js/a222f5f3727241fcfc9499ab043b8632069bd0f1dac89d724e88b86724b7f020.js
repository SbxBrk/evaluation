
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
            Float64Array >> v6;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        return f1;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5();
FuzzerInjectionPoint(9);
    return f5++;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(f1, Float64Array, f1);
FuzzerInjectionPoint(12);
f1(f1, f1, Float64Array);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);