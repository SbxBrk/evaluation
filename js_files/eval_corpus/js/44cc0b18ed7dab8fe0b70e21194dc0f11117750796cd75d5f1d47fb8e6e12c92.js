
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
const v3 = new C2();
FuzzerInjectionPoint(4);
const v4 = new C2();
FuzzerInjectionPoint(5);
v4[16] = v4;
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
    function f8() {
FuzzerInjectionPoint(8);
        const v17 = {

            ..."p",

            f: "p",

            ..."ignoreCase",

            ["p"](a13, a14) {
FuzzerInjectionPoint(13);
            },

            o(a16) {
FuzzerInjectionPoint(15);
                return a16;
FuzzerInjectionPoint(16);
            },

        };
FuzzerInjectionPoint(18);
        return v17;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v18 = f8();
FuzzerInjectionPoint(21);
    const v19 = f8();
FuzzerInjectionPoint(22);
    class C20 extends f8 {

    }
FuzzerInjectionPoint(24);
    const v21 = new C20();
FuzzerInjectionPoint(25);
    v21[6] = v21;
FuzzerInjectionPoint(26);
    new C20();
FuzzerInjectionPoint(27);
    const v23 = new C20();
FuzzerInjectionPoint(28);
    function F24(a26, a27, a28) {
FuzzerInjectionPoint(29);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
        a26[4] = 44290;
FuzzerInjectionPoint(31);
        a26[4];
FuzzerInjectionPoint(32);
        this.h = f8;
FuzzerInjectionPoint(33);
        this.f = a27;
FuzzerInjectionPoint(34);
        this.g = a27;
FuzzerInjectionPoint(35);
        typeof v23;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    new F24(v21);
FuzzerInjectionPoint(38);
    const v32 = new F24(v19);
FuzzerInjectionPoint(39);
    v32[4] = v19;
FuzzerInjectionPoint(40);
    new F24(v32);
FuzzerInjectionPoint(41);
    a7[16] = 3;
FuzzerInjectionPoint(42);
    a6[16] = a6;
FuzzerInjectionPoint(43);
    a7[16];
FuzzerInjectionPoint(44);
    a6[16] = a6;
FuzzerInjectionPoint(45);
    return v18;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f5(v3, C2);
FuzzerInjectionPoint(48);
class C36 {

    constructor(a38, a39) {
FuzzerInjectionPoint(50);
        const t49 = this.e;
FuzzerInjectionPoint(51);
        t49(v4, this);
FuzzerInjectionPoint(52);
        f5(this, f5);
FuzzerInjectionPoint(53);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(54);
        f5(this, f5);
FuzzerInjectionPoint(55);
    }

    e = f5;

}
FuzzerInjectionPoint(58);
new C36(v3, v3);