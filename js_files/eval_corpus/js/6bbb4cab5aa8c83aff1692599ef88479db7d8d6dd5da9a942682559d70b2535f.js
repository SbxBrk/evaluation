
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    a4.length;
FuzzerInjectionPoint(6);
    a3[16] = a3;
FuzzerInjectionPoint(7);
    a4[16];
FuzzerInjectionPoint(8);
    a4[16] = a4;
FuzzerInjectionPoint(9);
    a3[16] = a3;
FuzzerInjectionPoint(10);
    const v9 = {

        set e(a8) {
FuzzerInjectionPoint(12);
        },

        [a3]: v1,

    };
FuzzerInjectionPoint(15);
    v9.h = v9;
FuzzerInjectionPoint(16);
    return v9;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v10 = f2(C0, v1);
FuzzerInjectionPoint(19);
const v11 = f2(v1, C0);
FuzzerInjectionPoint(20);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(22);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(23);
        f2(this, v10);
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
new C12(C12, v11);