
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
const v3 = [-2147483647];
FuzzerInjectionPoint(3);
v3.fill;
FuzzerInjectionPoint(4);
const v7 = {};
FuzzerInjectionPoint(5);
let v8 = -1311489710;
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
    const v11 = v8--;
FuzzerInjectionPoint(8);
    function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(9);
        a13.at();
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f12(v3);
FuzzerInjectionPoint(12);
    f12(v3, -163530867, v11, v8);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f9();
FuzzerInjectionPoint(15);
f9();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(17);
f9();
FuzzerInjectionPoint(18);