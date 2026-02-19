
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
        const v12 = {

            ..."p",

            ["p"](a10, a11) {
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
        return v12;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v13 = f6();
FuzzerInjectionPoint(14);
    class C14 extends f6 {

    }
FuzzerInjectionPoint(16);
    C14[6] = C14;
FuzzerInjectionPoint(17);
    const v15 = new C14();
FuzzerInjectionPoint(18);
    function F16(a18, a19, a20) {
FuzzerInjectionPoint(19);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
        a19[7] = a19;
FuzzerInjectionPoint(21);
        class C21 {

            #d;

        }
FuzzerInjectionPoint(24);
        const v22 = new C21();
FuzzerInjectionPoint(25);
        const t24 = v22.constructor;
FuzzerInjectionPoint(26);
        new t24();
FuzzerInjectionPoint(27);
        const v25 = new C21();
FuzzerInjectionPoint(28);
        v25.propertyIsEnumerable();
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    new F16(C14, f6);
FuzzerInjectionPoint(31);
    const v28 = new F16(f6, v13);
FuzzerInjectionPoint(32);
    new F16(v28, v15);
FuzzerInjectionPoint(33);
    a5[16] = 3;
FuzzerInjectionPoint(34);
    a4[16] = a4;
FuzzerInjectionPoint(35);
    a5[16];
FuzzerInjectionPoint(36);
    a5[16] = a5;
FuzzerInjectionPoint(37);
    a4[16] = a4;
FuzzerInjectionPoint(38);
    return f3;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const t39 = f3(C2, C2);
FuzzerInjectionPoint(41);
t39(v0, C2);
FuzzerInjectionPoint(42);
class C33 {

    constructor(a35, a36) {
FuzzerInjectionPoint(44);
        f3(this, f3);
FuzzerInjectionPoint(45);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(46);
        f3(this, f3);
FuzzerInjectionPoint(47);
    }

}
FuzzerInjectionPoint(49);
new C33();