
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v7 = {

        c: null,

        f: f1,

        __proto__: null,

        b: null,

        [null]: null,

        e: null,

        n() {
FuzzerInjectionPoint(10);
            super.a &= this;
FuzzerInjectionPoint(11);
            new WeakMap();
FuzzerInjectionPoint(12);
            const v5 = super.b;
FuzzerInjectionPoint(13);
            new f1(this);
FuzzerInjectionPoint(14);
            return v5;
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v7;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
const v9 = f1();
FuzzerInjectionPoint(21);
const v10 = f1();
FuzzerInjectionPoint(22);
class C11 {

    static get e() {
FuzzerInjectionPoint(24);
        let v13 = new WebAssembly.Global({ value: "i32", mutable: false }, 1);
FuzzerInjectionPoint(25);
        Reflect.construct(f1, [], f1);
FuzzerInjectionPoint(26);
        return v10;
FuzzerInjectionPoint(27);
    }

    static #m(a18) {
FuzzerInjectionPoint(29);
        try {
FuzzerInjectionPoint(30);
            new f1();
FuzzerInjectionPoint(31);
        } catch(e23) {
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        return v9;
FuzzerInjectionPoint(34);
    }

}
FuzzerInjectionPoint(36);
new C11();
FuzzerInjectionPoint(37);
new C11();
FuzzerInjectionPoint(38);
new C11();
FuzzerInjectionPoint(39);
new Uint8Array(7);
FuzzerInjectionPoint(40);
new Float32Array(8);
FuzzerInjectionPoint(41);
new Int32Array(15);
FuzzerInjectionPoint(42);
try {
FuzzerInjectionPoint(43);
const t0 = 0;
FuzzerInjectionPoint(44);
t0();
FuzzerInjectionPoint(45);
} catch (e) {}
FuzzerInjectionPoint(46);
function F43(a45) {
FuzzerInjectionPoint(47);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
class C46 extends F43 {

}
FuzzerInjectionPoint(51);
const v47 = new Float32Array();
FuzzerInjectionPoint(52);
const v49 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(53);
new Float32Array(F43, ...v49, 4096, C46, ...v47);