
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
const v4 = new C3();
FuzzerInjectionPoint(4);
const v5 = new C3();
FuzzerInjectionPoint(5);
v5[16] = v5;
FuzzerInjectionPoint(6);
function f6(a7, a8) {
FuzzerInjectionPoint(7);
    a7[16] = v5;
FuzzerInjectionPoint(8);
    function f9() {
FuzzerInjectionPoint(9);
        const v18 = {

            ..."p",

            f: "p",

            ..."ignoreCase",

            ["p"](a14, a15) {
FuzzerInjectionPoint(14);
            },

            o(a17) {
FuzzerInjectionPoint(16);
                return a17;
FuzzerInjectionPoint(17);
            },

        };
FuzzerInjectionPoint(19);
        return v18;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v19 = f9();
FuzzerInjectionPoint(22);
    const v20 = f9();
FuzzerInjectionPoint(23);
    class C21 extends f9 {

    }
FuzzerInjectionPoint(25);
    const v22 = new C21();
FuzzerInjectionPoint(26);
    v22[6] = v22;
FuzzerInjectionPoint(27);
    const v23 = new C21();
FuzzerInjectionPoint(28);
    new C21();
FuzzerInjectionPoint(29);
    function F25(a27, a28, a29) {
FuzzerInjectionPoint(30);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(31);
        this.g = 275;
FuzzerInjectionPoint(32);
        a27[4] = Int32Array;
FuzzerInjectionPoint(33);
        a27[4];
FuzzerInjectionPoint(34);
        a28[7] = a28;
FuzzerInjectionPoint(35);
        this.h = v19;
FuzzerInjectionPoint(36);
        this.f = a27;
FuzzerInjectionPoint(37);
        this.g = a28;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    new F25(v22, f9);
FuzzerInjectionPoint(40);
    const v32 = new F25(v20, v19);
FuzzerInjectionPoint(41);
    v32[4] = C21;
FuzzerInjectionPoint(42);
    new F25(v32, v23);
FuzzerInjectionPoint(43);
    a8[16] = 3;
FuzzerInjectionPoint(44);
    a7[16] = a7;
FuzzerInjectionPoint(45);
    a8[16];
FuzzerInjectionPoint(46);
    a8[16] = a8;
FuzzerInjectionPoint(47);
    a7[16] = a7;
FuzzerInjectionPoint(48);
    return v5;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f6(v4, C3);
FuzzerInjectionPoint(51);
class C36 {

    constructor(a38, a39) {
FuzzerInjectionPoint(53);
        const t52 = this.e;
FuzzerInjectionPoint(54);
        t52(v5, this);
FuzzerInjectionPoint(55);
        f6(this, f6);
FuzzerInjectionPoint(56);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(57);
        f6(this, f6);
FuzzerInjectionPoint(58);
    }

    e = f6;

}
FuzzerInjectionPoint(61);
new C36(v4, f6);