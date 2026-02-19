
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v3 = new C1();
FuzzerInjectionPoint(5);
v3[16] = v3;
FuzzerInjectionPoint(6);
function f4(a5, a6) {
FuzzerInjectionPoint(7);
    function f7() {
FuzzerInjectionPoint(8);
        const v16 = {

            ..."p",

            f: "p",

            ..."ignoreCase",

            ["p"](a12, a13) {
FuzzerInjectionPoint(13);
            },

            o(a15) {
FuzzerInjectionPoint(15);
                return "p";
FuzzerInjectionPoint(16);
            },

        };
FuzzerInjectionPoint(18);
        return v16;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v17 = f7();
FuzzerInjectionPoint(21);
    const v18 = f7();
FuzzerInjectionPoint(22);
    const v19 = f7();
FuzzerInjectionPoint(23);
    class C20 extends f7 {

    }
FuzzerInjectionPoint(25);
    const v21 = new C20();
FuzzerInjectionPoint(26);
    v21[6] = v21;
FuzzerInjectionPoint(27);
    const v22 = new C20();
FuzzerInjectionPoint(28);
    const v23 = new C20();
FuzzerInjectionPoint(29);
    function F24(a26, a27, a28) {
FuzzerInjectionPoint(30);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(31);
        a26[4];
FuzzerInjectionPoint(32);
        a27[7] = a27;
FuzzerInjectionPoint(33);
        this.h = v18;
FuzzerInjectionPoint(34);
        this.f = a26;
FuzzerInjectionPoint(35);
        this.g = a27;
FuzzerInjectionPoint(36);
        typeof v23 === "number";
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    new F24(v21, v17);
FuzzerInjectionPoint(39);
    const v34 = new F24(v19, v18);
FuzzerInjectionPoint(40);
    new F24(v34, v22);
FuzzerInjectionPoint(41);
    a6[16] = 3;
FuzzerInjectionPoint(42);
    a5[16] = a5;
FuzzerInjectionPoint(43);
    a6[16];
FuzzerInjectionPoint(44);
    a6[16] = a6;
FuzzerInjectionPoint(45);
    a5[16] = a5;
FuzzerInjectionPoint(46);
    return v3;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f4(v2, C1);
FuzzerInjectionPoint(49);
class C38 {

    constructor(a40, a41) {
FuzzerInjectionPoint(51);
        const t50 = this.e;
FuzzerInjectionPoint(52);
        t50(v3, this);
FuzzerInjectionPoint(53);
        f4(this, f4);
FuzzerInjectionPoint(54);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(55);
        f4(this, f4);
FuzzerInjectionPoint(56);
    }

    e = f4;

}
FuzzerInjectionPoint(59);
new C38(C38, v2);