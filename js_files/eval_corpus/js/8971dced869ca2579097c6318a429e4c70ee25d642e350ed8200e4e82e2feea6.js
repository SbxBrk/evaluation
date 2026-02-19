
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
    a3[16] = a3;
FuzzerInjectionPoint(6);
    const v9 = {

        [-2]: 0.927504582796395,

        g: 5.923190277297278e+307,

        c: -0.0,

        a: -0.0,

        f: 0.927504582796395,

    };
FuzzerInjectionPoint(13);
    a4[16];
FuzzerInjectionPoint(14);
    const v13 = {

        set e(a12) {
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v13;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v14 = f2(C0, v1);
FuzzerInjectionPoint(21);
f2(C0, C0);
FuzzerInjectionPoint(22);
class C16 {

    constructor(a18, a19) {
FuzzerInjectionPoint(24);
        const t23 = this.e;
FuzzerInjectionPoint(25);
        t23(v1, this);
FuzzerInjectionPoint(26);
        f2(this, v14);
FuzzerInjectionPoint(27);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(28);
    }

    e = f2;

}
FuzzerInjectionPoint(31);
new C16();
FuzzerInjectionPoint(32);
new C16();