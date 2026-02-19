
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000.0,0.2908073800035873,-5.0,-1000000.0,-2.2250738585072014e-308,0.055802990847879985,-1000.0];
FuzzerInjectionPoint(2);
class C4 {

    [58918];

    [0.9829570959847691];

    constructor(a6, a7) {
FuzzerInjectionPoint(6);
        new Uint8ClampedArray(a7, 58918, 9);
FuzzerInjectionPoint(7);
        const v10 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
        for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(9);
            const v12 = v10 ^ v10;
FuzzerInjectionPoint(10);
            const v13 = v12 - v12;
FuzzerInjectionPoint(11);
            v13 * v13;
FuzzerInjectionPoint(12);
            try { v10.reduceRight(a7, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        super[a7] = 9;
FuzzerInjectionPoint(15);
        try { this["splice"](); } catch (e) {}
FuzzerInjectionPoint(16);
    }

    1000;

}
FuzzerInjectionPoint(19);
class C19 {

}
FuzzerInjectionPoint(21);
const v20 = new C19();
FuzzerInjectionPoint(22);
const v21 = new C19();
FuzzerInjectionPoint(23);
v21[16] = v21;
FuzzerInjectionPoint(24);
function f22(a23, a24) {
FuzzerInjectionPoint(25);
    function f25() {
FuzzerInjectionPoint(26);
        const v34 = {

            ..."p",

            f: "p",

            ..."ignoreCase",

            arguments: v0,

            ["p"](a30, a31) {
FuzzerInjectionPoint(32);
            },

            o(a33) {
FuzzerInjectionPoint(34);
                return this;
FuzzerInjectionPoint(35);
            },

        };
FuzzerInjectionPoint(37);
        return v34;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    const v35 = f25();
FuzzerInjectionPoint(40);
    const v36 = f25();
FuzzerInjectionPoint(41);
    class C37 extends f25 {

    }
FuzzerInjectionPoint(43);
    C37[6] = C37;
FuzzerInjectionPoint(44);
    const v38 = new C37();
FuzzerInjectionPoint(45);
    function F39(a41, a42, a43) {
FuzzerInjectionPoint(46);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(47);
        a42[7] = a42;
FuzzerInjectionPoint(48);
        this.h = v35;
FuzzerInjectionPoint(49);
        typeof C37;
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    new F39(C37, f25);
FuzzerInjectionPoint(52);
    const v46 = new F39(v36, v35);
FuzzerInjectionPoint(53);
    new C4(F39, 3);
FuzzerInjectionPoint(54);
    new F39(v46, v38);
FuzzerInjectionPoint(55);
    a24[16] = 3;
FuzzerInjectionPoint(56);
    a23[16] = a23;
FuzzerInjectionPoint(57);
    a24[16];
FuzzerInjectionPoint(58);
    a24[16] = a24;
FuzzerInjectionPoint(59);
    a23[16] = a23;
FuzzerInjectionPoint(60);
    return 58918;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
f22(v20, C19);
FuzzerInjectionPoint(63);
class C51 {

    constructor(a53, a54) {
FuzzerInjectionPoint(65);
        const t64 = this.e;
FuzzerInjectionPoint(66);
        t64(v21, this);
FuzzerInjectionPoint(67);
        f22(this, f22);
FuzzerInjectionPoint(68);
        %OptimizeFunctionOnNextCall(f22);
FuzzerInjectionPoint(69);
        f22(this, f22);
FuzzerInjectionPoint(70);
    }

    e = f22;

}
FuzzerInjectionPoint(73);
new C51(v20, 0.9829570959847691);