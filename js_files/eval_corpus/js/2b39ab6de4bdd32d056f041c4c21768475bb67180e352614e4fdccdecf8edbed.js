
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    a5[16] = a5;
FuzzerInjectionPoint(5);
    a6[16] = 536870888;
FuzzerInjectionPoint(6);
    a5[16] = 14;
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
                return a15;
FuzzerInjectionPoint(16);
            },

        };
FuzzerInjectionPoint(18);
        return v16;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f7[7] = Float32Array;
FuzzerInjectionPoint(21);
    const v17 = f7();
FuzzerInjectionPoint(22);
    const v18 = f7();
FuzzerInjectionPoint(23);
    class C19 extends f7 {

    }
FuzzerInjectionPoint(25);
    const v20 = new C19();
FuzzerInjectionPoint(26);
    const v21 = new C19();
FuzzerInjectionPoint(27);
    new C19();
FuzzerInjectionPoint(28);
    function F23(a25, a26, a27) {
FuzzerInjectionPoint(29);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
        a25[4] = a25;
FuzzerInjectionPoint(31);
        a25[4];
FuzzerInjectionPoint(32);
        a26[2] = a26;
FuzzerInjectionPoint(33);
        this.match = v17;
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    new F23(v20, f7);
FuzzerInjectionPoint(36);
    const v30 = new F23(v18, v17);
FuzzerInjectionPoint(37);
    v30[4] = v30;
FuzzerInjectionPoint(38);
    new F23(v30, v21);
FuzzerInjectionPoint(39);
    return v20;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
const v32 = f4(C3, C3);
FuzzerInjectionPoint(42);
class C33 {

    constructor(a35, a36) {
FuzzerInjectionPoint(44);
        Object.defineProperty(this, 16, { writable: true, configurable: true, value: v32 });
FuzzerInjectionPoint(45);
        const t44 = this.e;
FuzzerInjectionPoint(46);
        t44(C3, this);
FuzzerInjectionPoint(47);
        f4(this, f4);
FuzzerInjectionPoint(48);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(49);
        f4(this, f4);
FuzzerInjectionPoint(50);
    }

    e = f4;

}
FuzzerInjectionPoint(53);
new C33();