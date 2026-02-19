
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483647];
FuzzerInjectionPoint(2);
let v1 = -1311489710;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v3 = v1--;
FuzzerInjectionPoint(5);
    function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(6);
        class C9 {

            2651 = a6;

        }
FuzzerInjectionPoint(9);
        return v3;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f4(v0, v1, v3);
FuzzerInjectionPoint(12);
    return v1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();