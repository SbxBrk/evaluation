
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray();
FuzzerInjectionPoint(2);
function f6(a7, a8) {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f6();
FuzzerInjectionPoint(5);
f6();
FuzzerInjectionPoint(6);
function f12() {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C15 {

}
FuzzerInjectionPoint(10);
const v16 = new C15();
FuzzerInjectionPoint(11);
function f17(a18, a19) {
FuzzerInjectionPoint(12);
    function f20() {
FuzzerInjectionPoint(13);
        const v28 = {

            ..."p",

            ["p"](a24, a25) {
FuzzerInjectionPoint(16);
            },

            o(a27) {
FuzzerInjectionPoint(18);
            },

        };
FuzzerInjectionPoint(20);
        return v28;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v29 = f20();
FuzzerInjectionPoint(23);
    class C30 extends f20 {

    }
FuzzerInjectionPoint(25);
    const v31 = new C30();
FuzzerInjectionPoint(26);
    const v32 = new C30();
FuzzerInjectionPoint(27);
    const v33 = new C30();
FuzzerInjectionPoint(28);
    function F34(a36, a37, a38) {
FuzzerInjectionPoint(29);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
        a36[4];
FuzzerInjectionPoint(31);
        a37[7] = a37;
FuzzerInjectionPoint(32);
        this.h = f20;
FuzzerInjectionPoint(33);
        this.f = a36;
FuzzerInjectionPoint(34);
        v33 === "number";
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    new F34(v31, v29);
FuzzerInjectionPoint(37);
    const v43 = new F34(f20, f20);
FuzzerInjectionPoint(38);
    new F34(v43, v32);
FuzzerInjectionPoint(39);
    a19[16] = 3;
FuzzerInjectionPoint(40);
    a18[16] = a18;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f17(C15, C15);
FuzzerInjectionPoint(43);
class C46 {

    constructor(a48, a49) {
FuzzerInjectionPoint(45);
        const t44 = this.e;
FuzzerInjectionPoint(46);
        t44(v16, this);
FuzzerInjectionPoint(47);
        %OptimizeFunctionOnNextCall(f17);
FuzzerInjectionPoint(48);
        f17(this, f17);
FuzzerInjectionPoint(49);
    }

    e = f17;

}
FuzzerInjectionPoint(52);
new C46(C46, C15);
FuzzerInjectionPoint(53);
function f54(a55) {
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
function f56(a57) {
FuzzerInjectionPoint(56);
}
FuzzerInjectionPoint(57);
class C58 {

}
FuzzerInjectionPoint(59);
function f59(a60, a61) {
FuzzerInjectionPoint(60);
}