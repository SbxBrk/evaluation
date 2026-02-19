
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a3.isPrototypeOf();
FuzzerInjectionPoint(5);
    a2[16] = a2;
FuzzerInjectionPoint(6);
    a3[16];
FuzzerInjectionPoint(7);
    new Float32Array();
FuzzerInjectionPoint(8);
    class C8 {

        constructor(a10, a11) {
FuzzerInjectionPoint(10);
            try {
FuzzerInjectionPoint(11);
                a10 instanceof a10;
FuzzerInjectionPoint(12);
            } catch(e13) {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
        }

    }
FuzzerInjectionPoint(16);
    const v14 = new C8();
FuzzerInjectionPoint(17);
    new C8(v14, C8);
FuzzerInjectionPoint(18);
    a3[16] = a3;
FuzzerInjectionPoint(19);
    a2[16] = a2;
FuzzerInjectionPoint(20);
    const v18 = {

        set e(a17) {
FuzzerInjectionPoint(22);
        },

        [a2]: C0,

    };
FuzzerInjectionPoint(25);
    v18.h = v18;
FuzzerInjectionPoint(26);
    return v18;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v19 = f1(C0, C0);
FuzzerInjectionPoint(29);
class C20 {

    constructor(a22, a23) {
FuzzerInjectionPoint(31);
        f1(this, v19);
FuzzerInjectionPoint(32);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(33);
        f1(this, v19);
FuzzerInjectionPoint(34);
    }

}
FuzzerInjectionPoint(36);
new C20(f1, v19);