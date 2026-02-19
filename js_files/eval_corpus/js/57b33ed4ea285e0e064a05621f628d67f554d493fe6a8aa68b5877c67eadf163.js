
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [3.4950688175307487,-1000.0,0.7087287024349702];
FuzzerInjectionPoint(2);
const v2 = [1000000.0,-2.220446049250313e-16,-0.0,2.569020226488906,-1000000000.0,-1e-15,-155.2569960104255,1000.0,-5.0,-831.7050496652558];
FuzzerInjectionPoint(3);
const v3 = [1.1889421865990926,0.03072948147049903,-1000000.0,-437496.0706128146,0.24065608615379508,4.0,817853.3257773162];
FuzzerInjectionPoint(4);
class C6 {

}
FuzzerInjectionPoint(6);
const v7 = new C6();
FuzzerInjectionPoint(7);
const v8 = v3.__proto__;
FuzzerInjectionPoint(8);
const v9 = new C6();
FuzzerInjectionPoint(9);
v9[16] = 202268.86192536727;
FuzzerInjectionPoint(10);
function f10(a11, a12) {
FuzzerInjectionPoint(11);
    a12[16] = a11;
FuzzerInjectionPoint(12);
    for (const v14 in BigUint64Array) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f15() {
FuzzerInjectionPoint(15);
        const v21 = {

            [v8]: v1,

            [a11]: 1,

            ..."p",

            next() {
FuzzerInjectionPoint(20);
                return v7;
FuzzerInjectionPoint(21);
            },

            ..."ignoreCase",

            b: "p",

            [v2]: 1,

            h: f15,

            2: "p",

            o(a20) {
FuzzerInjectionPoint(28);
                return v2;
FuzzerInjectionPoint(29);
            },

        };
FuzzerInjectionPoint(31);
        return v21;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    const v22 = f15();
FuzzerInjectionPoint(34);
    const v23 = f15();
FuzzerInjectionPoint(35);
    const v24 = f15();
FuzzerInjectionPoint(36);
    class C25 extends f15 {

    }
FuzzerInjectionPoint(38);
    const v26 = new C25();
FuzzerInjectionPoint(39);
    function F27(a29, a30, a31) {
FuzzerInjectionPoint(40);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(41);
        a29[4] = a29;
FuzzerInjectionPoint(42);
        a29[4];
FuzzerInjectionPoint(43);
        a30[7] = a30;
FuzzerInjectionPoint(44);
        this.h = v23;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    new F27(v26, v22);
FuzzerInjectionPoint(47);
    const v34 = new F27(v24, v23);
FuzzerInjectionPoint(48);
    new F27(v34, C25);
FuzzerInjectionPoint(49);
    a12[16] = 3;
FuzzerInjectionPoint(50);
    a11[16] = a11;
FuzzerInjectionPoint(51);
    a12[16];
FuzzerInjectionPoint(52);
    a12[16] = a12;
FuzzerInjectionPoint(53);
    a11[16] = a11;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
f10(v7, C6);
FuzzerInjectionPoint(56);
class C38 {

    constructor(a40, a41) {
FuzzerInjectionPoint(58);
        const t57 = this.e;
FuzzerInjectionPoint(59);
        t57(v9, this);
FuzzerInjectionPoint(60);
        f10(this, f10);
FuzzerInjectionPoint(61);
        %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(62);
        f10(this, f10);
FuzzerInjectionPoint(63);
    }

    e = f10;

}
FuzzerInjectionPoint(66);
new C38(v2, f10);