
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const t5 = f8.constructor;
FuzzerInjectionPoint(7);
    t5(f3);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
gc();
FuzzerInjectionPoint(11);
new Float64Array(257);
FuzzerInjectionPoint(12);