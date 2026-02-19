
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
            },

        };
FuzzerInjectionPoint(17);
        return v16;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v17 = f7();
FuzzerInjectionPoint(20);
    const v18 = f7();
FuzzerInjectionPoint(21);
    const v19 = f7();
FuzzerInjectionPoint(22);
    class C20 extends f7 {

    }
FuzzerInjectionPoint(24);
    const v21 = new C20();
FuzzerInjectionPoint(25);
    v21[6] = v21;
FuzzerInjectionPoint(26);
    const v22 = new C20();
FuzzerInjectionPoint(27);
    const v23 = new C20();
FuzzerInjectionPoint(28);
    function F24(a26, a27, a28) {
FuzzerInjectionPoint(29);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
        a26[4];
FuzzerInjectionPoint(31);
        a27[7] = a27;
FuzzerInjectionPoint(32);
        this.h = v18;
FuzzerInjectionPoint(33);
        this.g = a27;
FuzzerInjectionPoint(34);
        typeof v23;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    new F24(v21, v17);
FuzzerInjectionPoint(37);
    const v32 = new F24(v19, v18);
FuzzerInjectionPoint(38);
    new F24(v32, v22);
FuzzerInjectionPoint(39);
    F24 % F24;
FuzzerInjectionPoint(40);
    a6[16] = 3;
FuzzerInjectionPoint(41);
    a5[16] = a5;
FuzzerInjectionPoint(42);
    a6[16];
FuzzerInjectionPoint(43);
    a6[16] = a6;
FuzzerInjectionPoint(44);
    a5[16] = a5;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f4(v2, C1);
FuzzerInjectionPoint(47);
class C37 {

    constructor(a39, a40) {
FuzzerInjectionPoint(49);
        const t48 = this.e;
FuzzerInjectionPoint(50);
        t48(v3, this);
FuzzerInjectionPoint(51);
        f4(this, f4);
FuzzerInjectionPoint(52);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(53);
        f4(this, f4);
FuzzerInjectionPoint(54);
    }

    e = f4;

}
FuzzerInjectionPoint(57);
new C37();