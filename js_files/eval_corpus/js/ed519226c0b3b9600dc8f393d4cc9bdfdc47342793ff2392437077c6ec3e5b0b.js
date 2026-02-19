
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    return a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C7 {

}
FuzzerInjectionPoint(7);
const v8 = new C7();
FuzzerInjectionPoint(8);
const v9 = new C7();
FuzzerInjectionPoint(9);
v9[16] = 202268.86192536727;
FuzzerInjectionPoint(10);
function f10(a11, a12) {
FuzzerInjectionPoint(11);
    a12[16] = a11;
FuzzerInjectionPoint(12);
    try {
FuzzerInjectionPoint(13);
        const v14 = new BigUint64Array(3, a11, a12);
FuzzerInjectionPoint(14);
        for (const v15 in v14) {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    } catch(e16) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    function f17() {
FuzzerInjectionPoint(19);
        const v27 = {

            ..."p",

            ...v1,

            next() {
FuzzerInjectionPoint(23);
                return a11;
FuzzerInjectionPoint(24);
            },

            ..."ignoreCase",

            ["p"](a23, a24) {
FuzzerInjectionPoint(27);
            },

            o(a26) {
FuzzerInjectionPoint(29);
                return v1;
FuzzerInjectionPoint(30);
            },

        };
FuzzerInjectionPoint(32);
        return v27;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    const v28 = f17();
FuzzerInjectionPoint(35);
    const v29 = f17();
FuzzerInjectionPoint(36);
    const v30 = f17();
FuzzerInjectionPoint(37);
    class C31 extends f17 {

    }
FuzzerInjectionPoint(39);
    const v32 = new C31();
FuzzerInjectionPoint(40);
    v32[6] = v32;
FuzzerInjectionPoint(41);
    const v33 = new C31();
FuzzerInjectionPoint(42);
    const v34 = new C31();
FuzzerInjectionPoint(43);
    function F35(a37, a38, a39) {
FuzzerInjectionPoint(44);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(45);
        a37[4] = a37;
FuzzerInjectionPoint(46);
        a37[4];
FuzzerInjectionPoint(47);
        a38[7] = a38;
FuzzerInjectionPoint(48);
        this.h = v29;
FuzzerInjectionPoint(49);
        this.f = a37;
FuzzerInjectionPoint(50);
        this.g = a38;
FuzzerInjectionPoint(51);
        typeof v34;
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    new F35(v32, v28);
FuzzerInjectionPoint(54);
    const v43 = new F35(v30, v29);
FuzzerInjectionPoint(55);
    Object.defineProperty(v43, 4, { configurable: true, value: f2 });
FuzzerInjectionPoint(56);
    new F35(v43, v33);
FuzzerInjectionPoint(57);
    a12[16] = 3;
FuzzerInjectionPoint(58);
    a11[16] = a11;
FuzzerInjectionPoint(59);
    a12[16];
FuzzerInjectionPoint(60);
    a12[16] = a12;
FuzzerInjectionPoint(61);
    a11[16] = a11;
FuzzerInjectionPoint(62);
    return a12;
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
f10(v8, C7);
FuzzerInjectionPoint(65);
class C47 {

    constructor(a49, a50) {
FuzzerInjectionPoint(67);
        const t66 = this.e;
FuzzerInjectionPoint(68);
        t66(v9, this);
FuzzerInjectionPoint(69);
        f10(this, f10);
FuzzerInjectionPoint(70);
        %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(71);
        f10(this, f10);
FuzzerInjectionPoint(72);
    }

    e = f10;

}
FuzzerInjectionPoint(75);
new C47(f2, v8);