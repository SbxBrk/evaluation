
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
        new t24(f3);
FuzzerInjectionPoint(27);
        new C21();
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    new F16(C14, f6);
FuzzerInjectionPoint(30);
    const v27 = new F16(f6, v13);
FuzzerInjectionPoint(31);
    new F16(v27, v15);
FuzzerInjectionPoint(32);
    a5[16] = 3;
FuzzerInjectionPoint(33);
    a4[16] = a4;
FuzzerInjectionPoint(34);
    a5[16];
FuzzerInjectionPoint(35);
    a5[16] = a5;
FuzzerInjectionPoint(36);
    a4[16] = a4;
FuzzerInjectionPoint(37);
    return f3;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const t38 = f3(C2, C2);
FuzzerInjectionPoint(40);
t38(v0, C2);
FuzzerInjectionPoint(41);
class C32 {

    constructor(a34, a35) {
FuzzerInjectionPoint(43);
        f3(this, f3);
FuzzerInjectionPoint(44);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(45);
        f3(this, f3);
FuzzerInjectionPoint(46);
    }

}
FuzzerInjectionPoint(48);
new C32(v0, 3);