
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F6(a8, a9, a10) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    ([Float32Array,Float32Array]).flat(3732).fill(a10);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F6(3732, 256, 3732);
FuzzerInjectionPoint(6);
new Array(1000);
FuzzerInjectionPoint(7);
const v20 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0F,

    0x02, 0x60, 0x08, 0x7C, 0x7E, 0x7E, 0x7D, 0x7E, 0x7E, 0x7E,

    0x7F, 0x00, 0x60, 0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01,

    0x00, 0x05, 0x01, 0x00, 0x0D, 0x05, 0x02, 0x00, 0x00, 0x00,

    0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00,

    0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(15);
gc({});
FuzzerInjectionPoint(16);
function f24() {
FuzzerInjectionPoint(17);
    return Array;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f24();
FuzzerInjectionPoint(20);
const v28 = {

    set a(a27) {
FuzzerInjectionPoint(22);
    },

};
FuzzerInjectionPoint(24);
try { v28.toUpperCase(); } catch (e) {}
FuzzerInjectionPoint(25);
const v33 = /foo(?<=bar)baznt?/dsy;
FuzzerInjectionPoint(26);
const v34 = /9Ga*b|c/mdgiy;
FuzzerInjectionPoint(27);
const v35 = /\1112/mdsgiy;
FuzzerInjectionPoint(28);
function F36(a38, a39, a40, a41) {
FuzzerInjectionPoint(29);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
    class C43 {

        static #p(a45, a46) {
FuzzerInjectionPoint(32);
        }

        static [-268435456] = -268435456;

        constructor(a48, a49) {
FuzzerInjectionPoint(35);
        }

        static #e;

    }
FuzzerInjectionPoint(38);
    function f50() {
FuzzerInjectionPoint(39);
        return -268435456;
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    function f51() {
FuzzerInjectionPoint(42);
        return f50;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    const v52 = [C43];
FuzzerInjectionPoint(45);
    class C53 extends f51 {

        static 268435441 = v52;

        get h() {
FuzzerInjectionPoint(48);
            super.c = v52;
FuzzerInjectionPoint(49);
        }

    }
FuzzerInjectionPoint(51);
    this.d = "TXqCY";
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
class C65 {

    static get b() {
FuzzerInjectionPoint(55);
    }

    static b;

}
FuzzerInjectionPoint(58);
function f67(a68, a69, a70) {
FuzzerInjectionPoint(59);
    return a68;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
class C71 extends f67 {

    static ["name"] = C65;

}
FuzzerInjectionPoint(64);
new F36("376052722", v34, v34, v35);
FuzzerInjectionPoint(65);
new F36("p", v33, v34, v35);
FuzzerInjectionPoint(66);
new F36("p", v34, v34, v33);
FuzzerInjectionPoint(67);
function F77(a79) {
FuzzerInjectionPoint(68);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(69);
    const v80 = this?.constructor;
FuzzerInjectionPoint(70);
    try { new v80(); } catch (e) {}
FuzzerInjectionPoint(71);
    a79 ?? a79;
FuzzerInjectionPoint(72);
}
FuzzerInjectionPoint(73);
class C83 extends F77 {

}