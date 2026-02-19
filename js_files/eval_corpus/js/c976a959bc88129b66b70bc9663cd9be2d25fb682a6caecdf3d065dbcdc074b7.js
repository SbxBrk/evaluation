
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint16Array {

}
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
const v4 = new C3();
FuzzerInjectionPoint(6);
const v5 = new C3();
FuzzerInjectionPoint(7);
v5[16] = v5;
FuzzerInjectionPoint(8);
function f6(a7, a8) {
FuzzerInjectionPoint(9);
    a8[16] = C1;
FuzzerInjectionPoint(10);
    function f9() {
FuzzerInjectionPoint(11);
        const v18 = {

            ..."p",

            f: "p",

            ..."ignoreCase",

            ["p"](a14, a15) {
FuzzerInjectionPoint(16);
            },

            o(a17) {
FuzzerInjectionPoint(18);
            },

        };
FuzzerInjectionPoint(20);
        return v18;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v19 = f9();
FuzzerInjectionPoint(23);
    const v20 = f9();
FuzzerInjectionPoint(24);
    const v21 = f9();
FuzzerInjectionPoint(25);
    class C22 extends f9 {

    }
FuzzerInjectionPoint(27);
    const v23 = new C22();
FuzzerInjectionPoint(28);
    v23[6] = v23;
FuzzerInjectionPoint(29);
    const v24 = new C22();
FuzzerInjectionPoint(30);
    new C22();
FuzzerInjectionPoint(31);
    function F26(a28, a29, a30) {
FuzzerInjectionPoint(32);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
        a28[4];
FuzzerInjectionPoint(34);
        a29[7] = a29;
FuzzerInjectionPoint(35);
        this.h = v20;
FuzzerInjectionPoint(36);
        this.f = a28;
FuzzerInjectionPoint(37);
        this.g = a29;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    new F26(v23, v19);
FuzzerInjectionPoint(40);
    const v33 = new F26(v21, v20);
FuzzerInjectionPoint(41);
    v33[4] = C1;
FuzzerInjectionPoint(42);
    new F26(v33, v24);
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
    return a7;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f6(v4, C3);
FuzzerInjectionPoint(51);
class C37 {

    constructor(a39, a40) {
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
new C37();