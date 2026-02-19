
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C7 {

    static 5 = 0.9987684019330763;

    static g = "asyncIterator";

    16;

}
FuzzerInjectionPoint(9);
const v8 = new C7("asyncIterator", 0.9987684019330763);
FuzzerInjectionPoint(10);
const v9 = new C7(4.0, 4.0);
FuzzerInjectionPoint(11);
const v10 = new C7(v9, 4.0);
FuzzerInjectionPoint(12);
function f11(a12, a13) {
FuzzerInjectionPoint(13);
    a12[16] = a12;
FuzzerInjectionPoint(14);
    const v19 = {

        a: a13,

        f: a12,

        set e(a15) {
FuzzerInjectionPoint(18);
            super[F0] = a12;
FuzzerInjectionPoint(19);
            0 < 4;
FuzzerInjectionPoint(20);
        },

        h: 4.0,

        [a12]: v9,

    };
FuzzerInjectionPoint(24);
    return v19;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v20 = f11(v8);
FuzzerInjectionPoint(27);
const v21 = f11(v9);
FuzzerInjectionPoint(28);
class C22 {

    constructor(a24, a25) {
FuzzerInjectionPoint(30);
        f11(this, v20);
FuzzerInjectionPoint(31);
        f11(this).f;
FuzzerInjectionPoint(32);
        %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(33);
        f11(this);
FuzzerInjectionPoint(34);
    }

    e = f11;

    #a = 0.9987684019330763;

}
FuzzerInjectionPoint(38);
try { C22.propertyIsEnumerable(v21); } catch (e) {}
FuzzerInjectionPoint(39);
const v31 = new C22(v10);
FuzzerInjectionPoint(40);
v31[16] = v31;

const v32 = new C22();
FuzzerInjectionPoint(42);
v32[16];