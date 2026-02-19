
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483647];
FuzzerInjectionPoint(2);
let v1 = -1311489710;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    v1--;
FuzzerInjectionPoint(5);
    function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f4.b = f4;
FuzzerInjectionPoint(8);
    f4(v0, v1);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);