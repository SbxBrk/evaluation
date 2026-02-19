
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v9 = {

        c: null,

        ...null,

        set b(a3) {
FuzzerInjectionPoint(6);
        },

        __proto__: null,

        b: null,

        [null]: null,

        e: null,

        n() {
FuzzerInjectionPoint(12);
            new WeakMap();
FuzzerInjectionPoint(13);
            super.b;
FuzzerInjectionPoint(14);
            f1(this);
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
const v17 = new Int32Array(15);
FuzzerInjectionPoint(22);
try {
FuzzerInjectionPoint(23);
const t0 = 0;
FuzzerInjectionPoint(24);
t0();
FuzzerInjectionPoint(25);
} catch (e) {}
FuzzerInjectionPoint(26);
const v22 = /\11a/mdsgi;
FuzzerInjectionPoint(27);
v17.valueOf = f1;
FuzzerInjectionPoint(28);
gc({ type: "minor" });
FuzzerInjectionPoint(29);
SharedArrayBuffer.__proto__ = v22;
FuzzerInjectionPoint(30);
(7)[Symbol];
FuzzerInjectionPoint(31);
function F31(a33) {
FuzzerInjectionPoint(32);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
class C34 extends F31 {

}
FuzzerInjectionPoint(36);
let v35 = new WebAssembly.Global({ value: "f32", mutable: true }, 0.1525624);
FuzzerInjectionPoint(37);
gc();
FuzzerInjectionPoint(38);
new Float32Array();
FuzzerInjectionPoint(39);
new Uint8ClampedArray(4096);