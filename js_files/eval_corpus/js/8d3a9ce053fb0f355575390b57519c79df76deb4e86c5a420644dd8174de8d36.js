
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        const v13 = {

            ..."p",

            f: "p",

            ["p"](a9, a10) {
FuzzerInjectionPoint(9);
            },

            o(a12) {
FuzzerInjectionPoint(11);
                return f2;
FuzzerInjectionPoint(12);
            },

        };
FuzzerInjectionPoint(14);
        return v13;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v14 = f5();
FuzzerInjectionPoint(17);
    class C15 extends f5 {

    }
FuzzerInjectionPoint(19);
    const v16 = new C15();
FuzzerInjectionPoint(20);
    v16[6] = v16;
FuzzerInjectionPoint(21);
    const v17 = new C15();
FuzzerInjectionPoint(22);
    const v18 = new C15();
FuzzerInjectionPoint(23);
    function F19(a21, a22, a23) {
FuzzerInjectionPoint(24);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
        a21[4];
FuzzerInjectionPoint(26);
        a22[7] = a22;
FuzzerInjectionPoint(27);
        this.h = f5;
FuzzerInjectionPoint(28);
        this.g = a22;
FuzzerInjectionPoint(29);
        typeof v18;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    new F19(v16, f5);
FuzzerInjectionPoint(32);
    const v27 = new F19(v14, f5);
FuzzerInjectionPoint(33);
    new F19(v27, v17);
FuzzerInjectionPoint(34);
    a4[16] = 3;
FuzzerInjectionPoint(35);
    const v30 = new Set();
FuzzerInjectionPoint(36);
    function f31() {
FuzzerInjectionPoint(37);
        v30.has();
FuzzerInjectionPoint(38);
        return f31;
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    f31();
FuzzerInjectionPoint(41);
    a3[16] = a3;
FuzzerInjectionPoint(42);
    a4[16];
FuzzerInjectionPoint(43);
    a4[16] = a4;
FuzzerInjectionPoint(44);
    return C1;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f2(C1, C1);
FuzzerInjectionPoint(47);
class C36 {

    constructor(a38, a39) {
FuzzerInjectionPoint(49);
        const t48 = this.e;
FuzzerInjectionPoint(50);
        t48(C1, this);
FuzzerInjectionPoint(51);
        f2(this, f2);
FuzzerInjectionPoint(52);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(53);
        f2(this, f2);
FuzzerInjectionPoint(54);
    }

    e = f2;

}
FuzzerInjectionPoint(57);
new C36(3, f2);