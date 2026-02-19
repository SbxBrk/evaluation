
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 268435440 >> ~268435440;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v5 = Array(v2);
FuzzerInjectionPoint(4);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
        function f11(a12) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        Array(f11.length);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f6();
FuzzerInjectionPoint(10);
    v5 == v5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);