
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    [58918];

    [0.9829570959847691];

    constructor(a5, a6) {
FuzzerInjectionPoint(5);
        super[a6] = 9;
FuzzerInjectionPoint(6);
        try { this["splice"](); } catch (e) {}
FuzzerInjectionPoint(7);
    }

    1000;

}
FuzzerInjectionPoint(10);
new C3();
FuzzerInjectionPoint(11);
class C10 extends C3 {

}
FuzzerInjectionPoint(13);
new C10();
FuzzerInjectionPoint(14);
class C13 {

}
FuzzerInjectionPoint(16);
const v14 = new C13();
FuzzerInjectionPoint(17);
const v15 = new C13();
FuzzerInjectionPoint(18);
v15[16] = v15;
FuzzerInjectionPoint(19);
function f16(a17, a18) {
FuzzerInjectionPoint(20);
    function f19() {
FuzzerInjectionPoint(21);
        const v28 = {

            ..."p",

            f: "p",

            ..."ignoreCase",

            ["p"](a24, a25) {
FuzzerInjectionPoint(26);
            },

            o(a27) {
FuzzerInjectionPoint(28);
                return 58918;
FuzzerInjectionPoint(29);
            },

        };
FuzzerInjectionPoint(31);
        return v28;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    const v29 = f19();
FuzzerInjectionPoint(34);
    const v30 = f19();
FuzzerInjectionPoint(35);
    class C31 extends f19 {

    }
FuzzerInjectionPoint(37);
    C31[6] = C31;
FuzzerInjectionPoint(38);
    const v32 = new C31();
FuzzerInjectionPoint(39);
    function F33(a35, a36, a37) {
FuzzerInjectionPoint(40);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(41);
        a36[7] = a36;
FuzzerInjectionPoint(42);
        this.h = v29;
FuzzerInjectionPoint(43);
        this.f = a35;
FuzzerInjectionPoint(44);
        this.g = a36;
FuzzerInjectionPoint(45);
        typeof C31;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    new F33(C31, f19);
FuzzerInjectionPoint(48);
    const v40 = new F33(v30, v29);
FuzzerInjectionPoint(49);
    new C3();
FuzzerInjectionPoint(50);
    const v42 = new F33(v40, v32);
FuzzerInjectionPoint(51);
    a18[16] = 3;
FuzzerInjectionPoint(52);
    a17[16] = a17;
FuzzerInjectionPoint(53);
    a18[16];
FuzzerInjectionPoint(54);
    a18[16] = a18;
FuzzerInjectionPoint(55);
    a17[16] = a17;
FuzzerInjectionPoint(56);
    return v42;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
f16(v14, C13);
FuzzerInjectionPoint(59);
class C45 {

    constructor(a47, a48) {
FuzzerInjectionPoint(61);
        const t60 = this.e;
FuzzerInjectionPoint(62);
        t60(v15, this);
FuzzerInjectionPoint(63);
        f16(this, f16);
FuzzerInjectionPoint(64);
        %OptimizeFunctionOnNextCall(f16);
FuzzerInjectionPoint(65);
        f16(this, f16);
FuzzerInjectionPoint(66);
    }

    e = f16;

}
FuzzerInjectionPoint(69);
new C45();