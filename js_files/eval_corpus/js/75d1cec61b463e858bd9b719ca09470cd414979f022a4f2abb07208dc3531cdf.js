
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F0();
FuzzerInjectionPoint(5);
const v3 = [536870912,4096,-65536,518643450];
FuzzerInjectionPoint(6);
const v4 = [0,-1700179042,7,-14,-65537];
FuzzerInjectionPoint(7);
function F6(a8, a9) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = {};
FuzzerInjectionPoint(11);
class C12 {

}
FuzzerInjectionPoint(13);
new C12();
FuzzerInjectionPoint(14);
const v14 = new C12();
FuzzerInjectionPoint(15);
function f15(a16, a17) {
FuzzerInjectionPoint(16);
    a16[16] = a16;
FuzzerInjectionPoint(17);
    F6 ?? F6;
FuzzerInjectionPoint(18);
    const v21 = new Uint8ClampedArray(2);
FuzzerInjectionPoint(19);
    const v23 = new Float32Array();
FuzzerInjectionPoint(20);
    a16[16] = a16;
FuzzerInjectionPoint(21);
    const v44 = {

        a: a17,

        c: v23,

        h: v4,

        set h(a25) {
FuzzerInjectionPoint(26);
        },

        ...v23,

        f: a16,

        [2](a27) {
FuzzerInjectionPoint(30);
        },

        set d(a29) {
FuzzerInjectionPoint(32);
        },

        set e(a31) {
FuzzerInjectionPoint(34);
            super[F6] = a16;
FuzzerInjectionPoint(35);
        },

        h: -999583.6677010162,

        [2](a33, a34, a35) {
FuzzerInjectionPoint(38);
        },

        arguments: v3,

        d: 2,

        h: 4.0,

        [a16]: v14,

        [v21](a37, a38, a39) {
FuzzerInjectionPoint(44);
        },

        m(a41, a42) {
FuzzerInjectionPoint(46);
        },

    };
FuzzerInjectionPoint(48);
    return v44;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f15(F0, F0);
FuzzerInjectionPoint(51);
f15[1] = f15;
FuzzerInjectionPoint(52);
const v46 = f15(v14);
FuzzerInjectionPoint(53);
class C47 {

    constructor(a49, a50) {
FuzzerInjectionPoint(55);
        this.__defineSetter__;
FuzzerInjectionPoint(56);
        f15(this, f15);
FuzzerInjectionPoint(57);
        this.f;
FuzzerInjectionPoint(58);
        %OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(59);
        f15(this);
FuzzerInjectionPoint(60);
    }

    e = f15;

}
FuzzerInjectionPoint(63);
try { C47.propertyIsEnumerable(v46); } catch (e) {}
FuzzerInjectionPoint(64);
new C47();
FuzzerInjectionPoint(65);
new C47();