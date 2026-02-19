
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483647];
FuzzerInjectionPoint(2);
let v1 = 13;
FuzzerInjectionPoint(3);
let v4 = -1311489710;
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    const v7 = v4--;
FuzzerInjectionPoint(6);
    v1--;
FuzzerInjectionPoint(7);
    -13;
FuzzerInjectionPoint(8);
    function f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(9);
        const v15 = {};
FuzzerInjectionPoint(10);
        v15[234] = v15;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f10(v0);
FuzzerInjectionPoint(13);
    f10(v0, v4, v7);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(18);
f6();
FuzzerInjectionPoint(19);