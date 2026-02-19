
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v4 = {

        g: v0,

        c: v0,

        ...v0,

        set e(a3) {
FuzzerInjectionPoint(8);
            v0[7] **= a3;
FuzzerInjectionPoint(9);
        },

        f: v0,

        h: v0,

        ...v0,

    };
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v5 = f1();
FuzzerInjectionPoint(16);
const v6 = f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(20);
        try { this.p(); } catch (e) {}
FuzzerInjectionPoint(21);
        this.toString();
FuzzerInjectionPoint(22);
    }

}
FuzzerInjectionPoint(24);
const v14 = new C8();
FuzzerInjectionPoint(25);
new C8(v14, v6);
FuzzerInjectionPoint(26);
function f16(a17, a18) {
FuzzerInjectionPoint(27);
    try { a17.n(f1); } catch (e) {}
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f16(v6, v5);
FuzzerInjectionPoint(30);
f16(v14, v6);
FuzzerInjectionPoint(31);
f16(v6, v5);
FuzzerInjectionPoint(32);
function f26() {
FuzzerInjectionPoint(33);
    [11,-46062,11,8402];
FuzzerInjectionPoint(34);
    -Math.round(Math);
FuzzerInjectionPoint(35);
    function F31(a33, a34, a35) {
FuzzerInjectionPoint(36);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    return F31;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f26();
FuzzerInjectionPoint(41);
f26();
FuzzerInjectionPoint(42);
%OptimizeMaglevOnNextCall(f26);
FuzzerInjectionPoint(43);
f26();