
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static 1073741824 = "m";

    #f;

}
FuzzerInjectionPoint(5);
new C3();
FuzzerInjectionPoint(6);
const v5 = new C3();
FuzzerInjectionPoint(7);
const v6 = new C3();
FuzzerInjectionPoint(8);
function f7() {
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new Uint8Array(v5);
FuzzerInjectionPoint(12);
function F12(a14, a15, a16) {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    try { new this(); } catch (e) {}
FuzzerInjectionPoint(15);
    a15 ?? a15;
FuzzerInjectionPoint(16);
    a16 ?? a16;
FuzzerInjectionPoint(17);
    this.c = Array;
FuzzerInjectionPoint(18);
    this.c = 4294967295n;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new Float64Array();
FuzzerInjectionPoint(21);
const v24 = new Float32Array(181);
FuzzerInjectionPoint(22);
[-3,1217790172,11,-9007199254740991,255];
FuzzerInjectionPoint(23);
const v27 = [];
FuzzerInjectionPoint(24);
for (let v28 = 0; v28 < 5; v28++) {
FuzzerInjectionPoint(25);
    try { v27.some(); } catch (e) {}
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
new Uint16Array(9, 10, 10);
FuzzerInjectionPoint(28);
class C35 {

    static #b;

}
FuzzerInjectionPoint(31);
new C35();
FuzzerInjectionPoint(32);
const v37 = new C35();
FuzzerInjectionPoint(33);
let v41 = undefined;
FuzzerInjectionPoint(34);
const v46 = {

    p(a43, a44) {
FuzzerInjectionPoint(36);
        let v45 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(37);
    },

    __proto__: undefined,

    f: 9007199254740991,

    [536870888]: 1.5554632819502635e+308,

};
FuzzerInjectionPoint(42);
v41 = v46;
FuzzerInjectionPoint(43);
const v47 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(44);
new BigInt64Array();
FuzzerInjectionPoint(45);
const v51 = ("m").constructor;
FuzzerInjectionPoint(46);
let v52;
FuzzerInjectionPoint(47);
try { v52 = new v51(v47); } catch (e) {}
FuzzerInjectionPoint(48);
function f53() {
FuzzerInjectionPoint(49);
    const v57 = {

        a: v52,

        get f() {
FuzzerInjectionPoint(52);
            return F12;
FuzzerInjectionPoint(53);
        },

        a: 64,

        maxByteLength: 181,

        [v24]: v24,

        h: 9007199254740991,

        ...v37,

        __proto__: v24,

        valueOf() {
FuzzerInjectionPoint(61);
            const t0 = "dNd";
FuzzerInjectionPoint(62);
            t0[2699094064] -= v24;
FuzzerInjectionPoint(63);
        },

    };
FuzzerInjectionPoint(65);
    v57.valueOf(v57, v57, 64, v57, v57);
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
for (let v59 = 0; v59 < 100; v59++) {
FuzzerInjectionPoint(68);
    f53();
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
try { Uint8Array(Uint8Array, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(71);
let v63 = undefined;
FuzzerInjectionPoint(72);
(v63 = "m") > ([-Infinity,-1.0])[2];