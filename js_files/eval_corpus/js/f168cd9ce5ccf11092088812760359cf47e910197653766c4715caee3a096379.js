
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { [41803]: Infinity, c: 41803, c: Infinity };
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
        a7.c;
FuzzerInjectionPoint(5);
        a8 * a8;
FuzzerInjectionPoint(6);
        return f5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5(-2.0, v2);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);