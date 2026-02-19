
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(2);
v4.indexOf(435);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    function f8(a9) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f8 * 23588;
FuzzerInjectionPoint(7);
    Number.isNaN(Math.cbrt(f7));
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f7.e = f7;
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);
f7();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);