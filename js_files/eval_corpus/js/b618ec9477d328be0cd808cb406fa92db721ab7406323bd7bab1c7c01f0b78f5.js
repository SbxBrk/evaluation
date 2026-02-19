
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v2 = -v1;
FuzzerInjectionPoint(4);
        Math.log2([536870912,4]);
FuzzerInjectionPoint(5);
        function f6(a7, a8) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        v2 % v2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const t10 = f0();
FuzzerInjectionPoint(12);
t10();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);