
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-536870912,268435456,1073741823,10,-6,32845];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
Object.defineProperty(C2, 16, { writable: true, enumerable: true, value: v0 });
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    a5[16] = a5;
FuzzerInjectionPoint(7);
    function f6() {
FuzzerInjectionPoint(8);
        const v15 = {

            ..."p",

            f: "p",

            ..."ignoreCase",

            ["p"](a11, a12) {
FuzzerInjectionPoint(13);
            },

            o(a14) {
FuzzerInjectionPoint(15);
                return "p";
FuzzerInjectionPoint(16);
            },

        };
FuzzerInjectionPoint(18);
        return v15;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v16 = f6();
FuzzerInjectionPoint(21);
    const v17 = f6();
FuzzerInjectionPoint(22);
    const v18 = f6();
FuzzerInjectionPoint(23);
    class C19 extends f6 {

    }
FuzzerInjectionPoint(25);
    const v20 = new C19();
FuzzerInjectionPoint(26);
    v20[6] = v20;
FuzzerInjectionPoint(27);
    const v21 = new C19();
FuzzerInjectionPoint(28);
    new C19();
FuzzerInjectionPoint(29);
    function F23(a25, a26, a27) {
FuzzerInjectionPoint(30);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(31);
        this.g = v21;
FuzzerInjectionPoint(32);
        Object.defineProperty(a25, 4, { writable: true, configurable: true, enumerable: true, value: Date });
FuzzerInjectionPoint(33);
        a25[4] = v18;
FuzzerInjectionPoint(34);
        a25[4];
FuzzerInjectionPoint(35);
        a26[7] = a26;
FuzzerInjectionPoint(36);
        this.h = v17;
FuzzerInjectionPoint(37);
        this.g = a26;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    new F23(v20, v16);
FuzzerInjectionPoint(40);
    const v30 = new F23(v18, v17);
FuzzerInjectionPoint(41);
    new F23(v30, v21);
FuzzerInjectionPoint(42);
    return C19;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f3(C2, C2);
FuzzerInjectionPoint(45);
class C33 {

    constructor(a35, a36) {
FuzzerInjectionPoint(47);
        const t46 = this.e;
FuzzerInjectionPoint(48);
        t46(C2, this);
FuzzerInjectionPoint(49);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(50);
        f3(this, f3);
FuzzerInjectionPoint(51);
    }

    e = f3;

}
FuzzerInjectionPoint(54);
new C33();