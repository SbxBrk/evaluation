
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?:ab)?/mdvgy;
FuzzerInjectionPoint(2);
const v1 = /(bW)/uds;
FuzzerInjectionPoint(3);
const v2 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;
FuzzerInjectionPoint(4);
function F3(a5) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        delete this[v2];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(this, "f", { configurable: true, set: f6 });
FuzzerInjectionPoint(10);
    this.f = a5;
FuzzerInjectionPoint(11);
    this.h = v0;
FuzzerInjectionPoint(12);
    this.c = a5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v9 = new F3(v1);
FuzzerInjectionPoint(15);
new F3(v1);
FuzzerInjectionPoint(16);
const v11 = new F3(v1);
FuzzerInjectionPoint(17);
class C15 {

    static p(a17, a18) {
FuzzerInjectionPoint(19);
        a18 = a17;
FuzzerInjectionPoint(20);
        return this;
FuzzerInjectionPoint(21);
    }

    static n(a20, a21) {
FuzzerInjectionPoint(23);
        class C22 extends F3 {

            #a = v9;

            [v11] = a20;

            static #g = this;

        }
FuzzerInjectionPoint(28);
        new C22();
FuzzerInjectionPoint(29);
        new C22();
FuzzerInjectionPoint(30);
        new C22();
FuzzerInjectionPoint(31);
        return v9;
FuzzerInjectionPoint(32);
    }

}
FuzzerInjectionPoint(34);
const v26 = new C15();
FuzzerInjectionPoint(35);
new C15();
FuzzerInjectionPoint(36);
new C15();
FuzzerInjectionPoint(37);
new Int8Array(256);
FuzzerInjectionPoint(38);
const v34 = new Uint32Array(3127);
FuzzerInjectionPoint(39);
const v37 = new BigInt64Array(2455);
FuzzerInjectionPoint(40);
function f38() {
FuzzerInjectionPoint(41);
    return v34;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
function f39(a40, a41, a42, a43) {
FuzzerInjectionPoint(44);
    const v58 = {

        get g() {
FuzzerInjectionPoint(46);
            const t0 = {};
FuzzerInjectionPoint(47);
            t0.h = v26;
FuzzerInjectionPoint(48);
            const v47 = {};
FuzzerInjectionPoint(49);
            v47.h = v26;
FuzzerInjectionPoint(50);
            v47.c = this;
FuzzerInjectionPoint(51);
            const v48 = {};
FuzzerInjectionPoint(52);
            v48.h = v26;
FuzzerInjectionPoint(53);
            v48.c = this;
FuzzerInjectionPoint(54);
            v48.f = C15;
FuzzerInjectionPoint(55);
            const v49 = {};
FuzzerInjectionPoint(56);
            v49.h = v26;
FuzzerInjectionPoint(57);
            v49.c = this;
FuzzerInjectionPoint(58);
            v49.b = this;
FuzzerInjectionPoint(59);
            const v52 = 3 || 3;
FuzzerInjectionPoint(60);
            !this;
FuzzerInjectionPoint(61);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(62);
            6 >>> 3;
FuzzerInjectionPoint(63);
            Math.log(6);
FuzzerInjectionPoint(64);
            return v52 || v52;
FuzzerInjectionPoint(65);
        },

    };
FuzzerInjectionPoint(67);
    return v58;
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
let v59 = f39(256, 256, v37, v34);
FuzzerInjectionPoint(70);
f39(2455, 3127, BigInt64Array, v59);
FuzzerInjectionPoint(71);
f39(3127, 256, f39, 2455);
FuzzerInjectionPoint(72);
const v62 = f38();
FuzzerInjectionPoint(73);
%PrepareFunctionForOptimization(f38);
FuzzerInjectionPoint(74);
f38();
FuzzerInjectionPoint(75);
const v64 = f38();
FuzzerInjectionPoint(76);
%OptimizeMaglevOnNextCall(f38);
FuzzerInjectionPoint(77);
let v65 = f38();
FuzzerInjectionPoint(78);
[v59,v65,...BigInt64Array] = v62;
FuzzerInjectionPoint(79);
new Uint32Array(v64, 2455, v65);
FuzzerInjectionPoint(80);
new Date();