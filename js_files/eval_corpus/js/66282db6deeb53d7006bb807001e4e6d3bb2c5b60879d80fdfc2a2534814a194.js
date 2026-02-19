
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
const v2 = new C0();
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    a4[16] = a4;
FuzzerInjectionPoint(7);
    a5[16];
FuzzerInjectionPoint(8);
    a5[16] = a5;
FuzzerInjectionPoint(9);
    a4[16] = a4;
FuzzerInjectionPoint(10);
    const v9 = {

        set e(a8) {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v9.h = v9;
FuzzerInjectionPoint(15);
    return v9;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v10 = f3(C0, v2);
FuzzerInjectionPoint(18);
f3(v1, C0);
FuzzerInjectionPoint(19);
const v12 = f3(C0, v2);
FuzzerInjectionPoint(20);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(22);
        const t21 = this.e;
FuzzerInjectionPoint(23);
        t21(v12, this);
FuzzerInjectionPoint(24);
        f3(this, v10);
FuzzerInjectionPoint(25);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(26);
    }

    e = f3;

}
FuzzerInjectionPoint(29);
new C13();
FuzzerInjectionPoint(30);
new C13();