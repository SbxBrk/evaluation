
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
class C4 {

}
FuzzerInjectionPoint(8);
function f5(a6, a7) {
FuzzerInjectionPoint(9);
    function f8() {
FuzzerInjectionPoint(10);
        const v12 = ([-25961]).unshift(~Float32Array);
FuzzerInjectionPoint(11);
        function f15() {
FuzzerInjectionPoint(12);
            for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            return "ignoreCase";
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        f15();
FuzzerInjectionPoint(17);
        f15();
FuzzerInjectionPoint(18);
        f15();
FuzzerInjectionPoint(19);
        const v25 = {

            ...C1,

            maxByteLength: v12,

            ..."p",

            f: "p",

            ..."ignoreCase",

            ["p"](a21, a22) {
FuzzerInjectionPoint(26);
            },

            o(a24) {
FuzzerInjectionPoint(28);
                return f8;
FuzzerInjectionPoint(29);
            },

        };
FuzzerInjectionPoint(31);
        return v25;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    const v26 = f8();
FuzzerInjectionPoint(34);
    const v27 = f8();
FuzzerInjectionPoint(35);
    class C28 extends f8 {

    }
FuzzerInjectionPoint(37);
    const v29 = new C28();
FuzzerInjectionPoint(38);
    const v30 = new C28();
FuzzerInjectionPoint(39);
    new C28();
FuzzerInjectionPoint(40);
    function F32(a34, a35, a36) {
FuzzerInjectionPoint(41);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(42);
        a34[4];
FuzzerInjectionPoint(43);
        a35[7] = a35;
FuzzerInjectionPoint(44);
        this.h = v26;
FuzzerInjectionPoint(45);
        this.f = a34;
FuzzerInjectionPoint(46);
        this.g = a35;
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    new F32(v29, f8);
FuzzerInjectionPoint(49);
    const v39 = new F32(v27, v26);
FuzzerInjectionPoint(50);
    new F32(v39, v30);
FuzzerInjectionPoint(51);
    a7[16] = 3;
FuzzerInjectionPoint(52);
    a6[16] = a6;
FuzzerInjectionPoint(53);
    a7[16];
FuzzerInjectionPoint(54);
    return C4;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f5(C4, C4);
FuzzerInjectionPoint(57);
class C43 {

    constructor(a45, a46) {
FuzzerInjectionPoint(59);
        const t58 = this.e;
FuzzerInjectionPoint(60);
        t58(C4, this);
FuzzerInjectionPoint(61);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(62);
        f5(this, f5);
FuzzerInjectionPoint(63);
    }

    e = f5;

}
FuzzerInjectionPoint(66);
new C43(3, f5);