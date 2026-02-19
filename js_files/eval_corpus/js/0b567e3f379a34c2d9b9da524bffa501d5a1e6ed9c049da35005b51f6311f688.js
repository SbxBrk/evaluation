
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        const v11 = {

            ..."p",

            f: "p",

            ["p"](a9, a10) {
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
        return v11;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v12 = f5();
FuzzerInjectionPoint(14);
    class C13 extends f5 {

    }
FuzzerInjectionPoint(16);
    C13[6] = C13;
FuzzerInjectionPoint(17);
    const v14 = new C13();
FuzzerInjectionPoint(18);
    new C13();
FuzzerInjectionPoint(19);
    function F16(a18, a19, a20) {
FuzzerInjectionPoint(20);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
        a19[7] = a19;
FuzzerInjectionPoint(22);
        this.h = v12;
FuzzerInjectionPoint(23);
        class C21 {

            #d;

        }
FuzzerInjectionPoint(26);
        new C21();
FuzzerInjectionPoint(27);
        new C21();
FuzzerInjectionPoint(28);
        new C21();
FuzzerInjectionPoint(29);
        this.g = a19;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    new F16(C13, f5);
FuzzerInjectionPoint(32);
    const v26 = new F16(f5, v12);
FuzzerInjectionPoint(33);
    new F16(v26, v14);
FuzzerInjectionPoint(34);
    a4[16] = 3;
FuzzerInjectionPoint(35);
    a3[16] = a3;
FuzzerInjectionPoint(36);
    a4[16];
FuzzerInjectionPoint(37);
    a4[16] = a4;
FuzzerInjectionPoint(38);
    a3[16] = a3;
FuzzerInjectionPoint(39);
    return f2;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f2(C1, C1);
FuzzerInjectionPoint(42);
class C30 {

    constructor(a32, a33) {
FuzzerInjectionPoint(44);
        f2(this, f2);
FuzzerInjectionPoint(45);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(46);
        f2(this, f2);
FuzzerInjectionPoint(47);
    }

}
FuzzerInjectionPoint(49);
new C30();