
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    function f4(a5) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v8 = f4 * undefined;
FuzzerInjectionPoint(5);
    Math.hypot(Math.cbrt(23588));
FuzzerInjectionPoint(6);
    v8 ** v8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);