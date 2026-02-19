
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v4 = a2?.constructor;
FuzzerInjectionPoint(5);
    class C8 {

        ["a"] = "a";

        0;

        static [1397931216] = 1397931216;

        [6];

    }
FuzzerInjectionPoint(11);
    new C8();
FuzzerInjectionPoint(12);
    new C8();
FuzzerInjectionPoint(13);
    class C11 extends C8 {

        static #n(a13, a14) {
FuzzerInjectionPoint(15);
        }

        o(a16, a17, a18) {
FuzzerInjectionPoint(17);
        }

    }
FuzzerInjectionPoint(19);
    new C11();
FuzzerInjectionPoint(20);
    a2[16] = a2;
FuzzerInjectionPoint(21);
    const v21 = new Int8Array(C0, 1397931216, v4);
FuzzerInjectionPoint(22);
    class C23 {

    }
FuzzerInjectionPoint(24);
    function F24() {
FuzzerInjectionPoint(25);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
        this.g = -256;
FuzzerInjectionPoint(27);
        v21 instanceof Int16Array;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    const v28 = new F24();
FuzzerInjectionPoint(30);
    new Uint32Array(3127, v28);
FuzzerInjectionPoint(31);
    a2[16] = a2;
FuzzerInjectionPoint(32);
    const v34 = {

        set e(a33) {
FuzzerInjectionPoint(34);
        },

    };
FuzzerInjectionPoint(36);
    return f1;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
class C35 {

    constructor(a37, a38) {
FuzzerInjectionPoint(40);
        const t39 = this.e;
FuzzerInjectionPoint(41);
        t39(C0);
FuzzerInjectionPoint(42);
        f1(this);
FuzzerInjectionPoint(43);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(44);
        f1(this);
FuzzerInjectionPoint(45);
    }

    e = f1;

}
FuzzerInjectionPoint(48);
new C35();
FuzzerInjectionPoint(49);
new C35();