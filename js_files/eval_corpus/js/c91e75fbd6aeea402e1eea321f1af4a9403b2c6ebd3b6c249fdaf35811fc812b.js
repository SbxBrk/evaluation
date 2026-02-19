
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = -12;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
const v4 = new F0();
FuzzerInjectionPoint(7);
const v5 = new F0();
FuzzerInjectionPoint(8);
class C6 {

}
FuzzerInjectionPoint(10);
const v7 = new C6();
FuzzerInjectionPoint(11);
function f9(a10) {
FuzzerInjectionPoint(12);
    const v14 = {

        e: a10,

        g: v5,

        68: v4,

        ...v3,

        valueOf() {
FuzzerInjectionPoint(18);
            return C6;
FuzzerInjectionPoint(19);
        },

        get h() {
FuzzerInjectionPoint(21);
            return v7;
FuzzerInjectionPoint(22);
        },

        get e() {
FuzzerInjectionPoint(24);
        },

        [a10]: F0,

        b: f9,

        b: undefined,

        ...a10,

        a: C6,

        c: undefined,

        536870912: F0,

        a: a10,

        1: v3,

        d: a10,

        h: v5,

    };
FuzzerInjectionPoint(37);
    const v17 = {

        __proto__: null,

        n() {
FuzzerInjectionPoint(40);
            super.a &= this;
FuzzerInjectionPoint(41);
        },

    };
FuzzerInjectionPoint(43);
    return v14;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f9();
FuzzerInjectionPoint(46);
class C19 {

    constructor(a21, a22) {
FuzzerInjectionPoint(48);
        %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(49);
        f9();
FuzzerInjectionPoint(50);
    }

}
FuzzerInjectionPoint(52);
new C19();
FuzzerInjectionPoint(53);
new C19();
FuzzerInjectionPoint(54);
gc({});