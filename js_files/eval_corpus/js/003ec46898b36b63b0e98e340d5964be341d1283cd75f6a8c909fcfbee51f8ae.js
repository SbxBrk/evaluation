
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483647];
FuzzerInjectionPoint(2);
let v1 = -1311489710;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v4 = v1--;
FuzzerInjectionPoint(5);
    function f5(a6, a7, a8, a9) {
FuzzerInjectionPoint(6);
        (a9 ^ a9) < a9;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5.arguments = f5;
FuzzerInjectionPoint(9);
    return f5(v0, -163530867, v4, v1);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);