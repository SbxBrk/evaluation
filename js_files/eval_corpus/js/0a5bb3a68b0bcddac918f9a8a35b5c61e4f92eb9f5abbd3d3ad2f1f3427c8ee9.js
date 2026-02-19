
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,4096,-65536,518643450];
FuzzerInjectionPoint(2);
const v1 = [0,-1700179042,7,-14,-65537];
FuzzerInjectionPoint(3);
function F4(a6, a7) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
let v8 = "asyncIterator";
FuzzerInjectionPoint(7);
class C10 {

}
FuzzerInjectionPoint(9);
const v11 = new C10();
FuzzerInjectionPoint(10);
function f12(a13, a14) {
FuzzerInjectionPoint(11);
    const v17 = new Uint8ClampedArray();
FuzzerInjectionPoint(12);
    const v19 = new Float32Array();
FuzzerInjectionPoint(13);
    a13[16] = a13;
FuzzerInjectionPoint(14);
    const v39 = {

        a: a14,

        c: v19,

        h: v1,

        ...v19,

        f: a13,

        [2](a21) {
FuzzerInjectionPoint(21);
            v8 &= v8;
FuzzerInjectionPoint(22);
        },

        set d(a23) {
FuzzerInjectionPoint(24);
        },

        set e(a25) {
FuzzerInjectionPoint(26);
            super[F4] = a13;
FuzzerInjectionPoint(27);
        },

        h: -999583.6677010162,

        [2](a29, a30, a31) {
FuzzerInjectionPoint(30);
        },

        arguments: v0,

        d: 2,

        h: 4.0,

        [a13]: v11,

        [v17](a33, a34, a35) {
FuzzerInjectionPoint(36);
        },

        m(a37, a38) {
FuzzerInjectionPoint(38);
        },

    };
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f12(v11);
FuzzerInjectionPoint(42);
class C41 {

    constructor(a43, a44) {
FuzzerInjectionPoint(44);
        f12(this);
FuzzerInjectionPoint(45);
        %OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(46);
        f12(this);
FuzzerInjectionPoint(47);
    }

}
FuzzerInjectionPoint(49);
new C41();