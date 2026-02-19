
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    C0[f1] = a3;
FuzzerInjectionPoint(5);
    let v6 = 443928562;
FuzzerInjectionPoint(6);
    const v7 = ++v6;
FuzzerInjectionPoint(7);
    Math.acos(v7);
FuzzerInjectionPoint(8);
    +v6;
FuzzerInjectionPoint(9);
    v7 ^ -8;
FuzzerInjectionPoint(10);
    Math.asinh(-8);
FuzzerInjectionPoint(11);
    const v14 = {

        get e() {
FuzzerInjectionPoint(13);
            [a3];
FuzzerInjectionPoint(14);
            return a2;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v14;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
const v16 = f1();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(22);
f1(C0, v16);