
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v11 = {

        valueOf(a6) {
FuzzerInjectionPoint(5);
            (WeakMap = a4)?.h;
FuzzerInjectionPoint(6);
            new Date();
FuzzerInjectionPoint(7);
            let v10 = new WebAssembly.Global({ value: "f64", mutable: true }, 729.3141381548219);
FuzzerInjectionPoint(8);
            return v10;
FuzzerInjectionPoint(9);
        },

        [a3]: WeakMap,

        ...a3,

        __proto__: WeakMap,

    };
FuzzerInjectionPoint(14);
    return v11;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v12 = f2(WeakMap, v1);
FuzzerInjectionPoint(17);
const v13 = f2(f2, v1);
FuzzerInjectionPoint(18);
const v14 = f2(WeakMap, v12);
FuzzerInjectionPoint(19);
function F15(a17, a18, a19, a20) {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
    this.b = v1;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
new F15(v14, v14, v13, v14);
FuzzerInjectionPoint(24);
new F15(v13, v12, v13, WeakMap);
FuzzerInjectionPoint(25);
const v23 = new F15(v12, v12, v13, v12);
FuzzerInjectionPoint(26);
const v24 = /\p{gc=Nd}/dg;
FuzzerInjectionPoint(27);
/(?:ab)|cde/mdv;
FuzzerInjectionPoint(28);
function f26(a27, a28) {
FuzzerInjectionPoint(29);
    a27[a28];
FuzzerInjectionPoint(30);
    try {
FuzzerInjectionPoint(31);
        a28.p(F15, WeakMap, v13, v1);
FuzzerInjectionPoint(32);
    } catch(e31) {
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    return v23;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f26(v14, v1);
FuzzerInjectionPoint(37);
/6F(?:ab)/udgi;
FuzzerInjectionPoint(38);
function f35() {
FuzzerInjectionPoint(39);
    const v43 = {

        c: null,

        ...null,

        set b(a37) {
FuzzerInjectionPoint(43);
        },

        __proto__: null,

        b: null,

        [null]: null,

        e: null,

        n() {
FuzzerInjectionPoint(49);
            new WeakMap();
FuzzerInjectionPoint(50);
            super.b;
FuzzerInjectionPoint(51);
            f35(this);
FuzzerInjectionPoint(52);
        },

    };
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
function f44(a45, a46, a47) {
FuzzerInjectionPoint(56);
    'use strict';
FuzzerInjectionPoint(57);
    const v48 = %WasmStruct();
FuzzerInjectionPoint(58);
    v48 && WeakMap;
FuzzerInjectionPoint(59);
    return a47;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
f44(v24, f35, v12);
FuzzerInjectionPoint(62);
f35();
FuzzerInjectionPoint(63);
f35();
FuzzerInjectionPoint(64);
const v59 = /\11a/mdsgi;
FuzzerInjectionPoint(65);
const v60 = {};
FuzzerInjectionPoint(66);
SharedArrayBuffer.__proto__ = v59;
FuzzerInjectionPoint(67);
function F62(a64) {
FuzzerInjectionPoint(68);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
class C65 extends F62 {

}
FuzzerInjectionPoint(72);
gc();