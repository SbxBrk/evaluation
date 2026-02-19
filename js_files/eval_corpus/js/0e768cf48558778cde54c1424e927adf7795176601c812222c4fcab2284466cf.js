
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [536870912,4096,-65536,518643450];
FuzzerInjectionPoint(5);
function F4(a6, a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = {};
FuzzerInjectionPoint(9);
class C10 {

}
FuzzerInjectionPoint(11);
const v11 = new C10();
FuzzerInjectionPoint(12);
function f12(a13, a14) {
FuzzerInjectionPoint(13);
    a13.g = a13;
FuzzerInjectionPoint(14);
    a13[16] = a13;
FuzzerInjectionPoint(15);
    Uint8ClampedArray.prototype = Uint8ClampedArray;
FuzzerInjectionPoint(16);
    const v21 = new Int32Array();
FuzzerInjectionPoint(17);
    function f22(a23, a24, a25) {
FuzzerInjectionPoint(18);
        const v29 = {

            [a23](a27, a28) {
FuzzerInjectionPoint(20);
            },

            f: a24,

            [4]: a25,

            __proto__: BigInt64Array,

            d: a25,

            ...v21,

        };
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f22(4, f22, 85);
FuzzerInjectionPoint(29);
    f22();
FuzzerInjectionPoint(30);
    const v32 = new Uint8ClampedArray();
FuzzerInjectionPoint(31);
    const v34 = new Float32Array();
FuzzerInjectionPoint(32);
    a13[16] = a13;
FuzzerInjectionPoint(33);
    const v56 = {

        a: a14,

        c: v34,

        set h(a36) {
FuzzerInjectionPoint(37);
        },

        ...v34,

        f: a13,

        [2](a38) {
FuzzerInjectionPoint(41);
            /O/mdvg.dotAll;
FuzzerInjectionPoint(42);
        },

        set d(a42) {
FuzzerInjectionPoint(44);
        },

        set e(a44) {
FuzzerInjectionPoint(46);
            super[F4] = a13;
FuzzerInjectionPoint(47);
        },

        h: -999583.6677010162,

        [2](a46, a47, a48) {
FuzzerInjectionPoint(50);
        },

        arguments: v2,

        d: 2,

        h: 4.0,

        [a13]: v11,

        [v32](a50, a51, a52) {
FuzzerInjectionPoint(56);
        },

        m(a54, a55) {
FuzzerInjectionPoint(58);
            return a13;
FuzzerInjectionPoint(59);
        },

    };
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
f12(F0);
FuzzerInjectionPoint(63);
f12(v11);
FuzzerInjectionPoint(64);
class C59 {

    constructor(a61, a62) {
FuzzerInjectionPoint(66);
        f12(this);
FuzzerInjectionPoint(67);
        %OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(68);
        f12(this);
FuzzerInjectionPoint(69);
    }

    e = f12;

}
FuzzerInjectionPoint(72);
const v65 = new C59(F4, -999583.6677010162);
FuzzerInjectionPoint(73);
const t72 = v65.e;
FuzzerInjectionPoint(74);
t72(v9);
FuzzerInjectionPoint(75);
new C59();