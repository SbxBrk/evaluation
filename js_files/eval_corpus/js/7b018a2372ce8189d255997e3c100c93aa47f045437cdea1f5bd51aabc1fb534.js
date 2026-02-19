
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        ([-25961]).unshift(~Float32Array);
FuzzerInjectionPoint(6);
        const v18 = {

            ..."p",

            f: "p",

            ..."ignoreCase",

            ["p"](a14, a15) {
FuzzerInjectionPoint(11);
            },

            o(a17) {
FuzzerInjectionPoint(13);
                return f6;
FuzzerInjectionPoint(14);
            },

        };
FuzzerInjectionPoint(16);
        return v18;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v19 = f6();
FuzzerInjectionPoint(19);
    const v20 = f6();
FuzzerInjectionPoint(20);
    class C21 extends f6 {

    }
FuzzerInjectionPoint(22);
    const v22 = new C21();
FuzzerInjectionPoint(23);
    const v23 = new C21();
FuzzerInjectionPoint(24);
    new C21();
FuzzerInjectionPoint(25);
    function F25(a27, a28, a29) {
FuzzerInjectionPoint(26);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
        a27[4];
FuzzerInjectionPoint(28);
        a28[7] = a28;
FuzzerInjectionPoint(29);
        this.h = v19;
FuzzerInjectionPoint(30);
        this.f = a27;
FuzzerInjectionPoint(31);
        this.g = a28;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    new F25(v22, f6);
FuzzerInjectionPoint(34);
    const v32 = new F25(v20, v19);
FuzzerInjectionPoint(35);
    new F25(v32, v23);
FuzzerInjectionPoint(36);
    a5[16] = 3;
FuzzerInjectionPoint(37);
    a4[16] = a4;
FuzzerInjectionPoint(38);
    a5[16];
FuzzerInjectionPoint(39);
    a5[16] = a5;
FuzzerInjectionPoint(40);
    return a4;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f3(C2, C2);
FuzzerInjectionPoint(43);
class C36 {

    constructor(a38, a39) {
FuzzerInjectionPoint(45);
        const t44 = this.e;
FuzzerInjectionPoint(46);
        t44(C2, this);
FuzzerInjectionPoint(47);
        f3(this, f3);
FuzzerInjectionPoint(48);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(49);
        f3(this, f3);
FuzzerInjectionPoint(50);
    }

    e = f3;

}
FuzzerInjectionPoint(53);
new C36(Float32Array, 3);