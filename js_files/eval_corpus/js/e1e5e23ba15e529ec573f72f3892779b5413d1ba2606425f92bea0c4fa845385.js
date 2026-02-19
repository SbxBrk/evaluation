
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [-2147483647];
FuzzerInjectionPoint(5);
const v3 = v2 >= F0;
FuzzerInjectionPoint(6);
let v4 = -1311489710;
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    const v6 = v4--;
FuzzerInjectionPoint(9);
    function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(10);
        a9 === a9;
FuzzerInjectionPoint(11);
        return a10;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f7(v6, v3);
FuzzerInjectionPoint(14);
    f7(v2, v4);
FuzzerInjectionPoint(15);
    return v3;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);
f5();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(20);
f5();
FuzzerInjectionPoint(21);