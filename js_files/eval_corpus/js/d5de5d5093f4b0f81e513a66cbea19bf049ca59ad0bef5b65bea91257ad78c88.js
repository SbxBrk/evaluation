
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    new Int16Array(289);
FuzzerInjectionPoint(4);
    ([257,0,16,-12,-1545663704,60054,-1073741824,-350588351]).toLocaleString();
FuzzerInjectionPoint(5);
    this.g = -536870912;
FuzzerInjectionPoint(6);
    this.e = -536870912;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = new F0();
FuzzerInjectionPoint(9);
const v9 = new F0();
FuzzerInjectionPoint(10);
const v10 = new F0();
FuzzerInjectionPoint(11);
try { new Date(14, -3.0, 0n); } catch (e) {}
FuzzerInjectionPoint(12);
class C19 extends F0 {

    static f = -65536n;

    static get PI() {
FuzzerInjectionPoint(15);
        let v21;
FuzzerInjectionPoint(16);
        try { v21 = v9.of(this, v8); } catch (e) {}
FuzzerInjectionPoint(17);
        F0 * this;
FuzzerInjectionPoint(18);
        return v21;
FuzzerInjectionPoint(19);
    }

    constructor(a24, a25, a26) {
FuzzerInjectionPoint(21);
        super();
FuzzerInjectionPoint(22);
        let v27;
FuzzerInjectionPoint(23);
        try { v27 = new a24(v10, a26, a26, -65536n, a26); } catch (e) {}
FuzzerInjectionPoint(24);
        try {
FuzzerInjectionPoint(25);
            super.toDateString(v27, -29708n);
FuzzerInjectionPoint(26);
            const v31 = new Float64Array(-9007199254740991);
FuzzerInjectionPoint(27);
            function f32(a33, a34) {
FuzzerInjectionPoint(28);
                return 536870888;
FuzzerInjectionPoint(29);
            }
FuzzerInjectionPoint(30);
            v31[Symbol.toPrimitive] = f32;
FuzzerInjectionPoint(31);
            v31[134] = v31;
FuzzerInjectionPoint(32);
        } catch(e38) {
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
    }

}
FuzzerInjectionPoint(36);
const v39 = new C19(1024n, -65536n, -65536n);
FuzzerInjectionPoint(37);
const v40 = new C19(1024n, 1024n, -29708n);
FuzzerInjectionPoint(38);
const v41 = new C19(F0, 1024n, -29708n);
FuzzerInjectionPoint(39);
function F42(a44, a45, a46, a47) {
FuzzerInjectionPoint(40);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(41);
    this.f = -65536n;
FuzzerInjectionPoint(42);
    this.d = a46;
FuzzerInjectionPoint(43);
    const v48 = [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];
FuzzerInjectionPoint(44);
    function f49(a50, a51) {

        const v52 = { [v48]: a51 };

        class C53 {

        }

        new C53();
FuzzerInjectionPoint(49);
        return f49;

    }
FuzzerInjectionPoint(51);
    this.f = a47;

    this.b = a44;

}

const v55 = new F42(-65536n, v8, -29708n, v8);

new F42(-29708n, v39, 1024n, v10);
FuzzerInjectionPoint(56);
const v57 = new F42(-29708n, v8, -29708n, v9);
FuzzerInjectionPoint(57);
const v58 = /(?:ab)?/mdvgy;
FuzzerInjectionPoint(58);
const v59 = /(bW)/uds;

const v60 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;

function f61() {
FuzzerInjectionPoint(61);
    let v62;
FuzzerInjectionPoint(62);
    try { v62 = v8.m(v40, F0, v8, F0, v39); } catch (e) {}

    Symbol = v57;

    return v62;

}

v60[Symbol.toPrimitive] = f61;

function F66(a68) {
FuzzerInjectionPoint(68);
    if (!new.target) { throw 'must be called with new'; }

    function f69(a70) {

        delete this[v60];
FuzzerInjectionPoint(71);
    }

    Object.defineProperty(this, "f", { configurable: true, set: f69 });

    this.f = a68;
FuzzerInjectionPoint(74);
    this.h = v58;

    this.c = a68;

}

const v72 = new F66(v59);

new F66(v59);
FuzzerInjectionPoint(79);
const v74 = new F66(v59);
FuzzerInjectionPoint(80);
new Date(Date, Date);

let v78 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;

v78 &= v78;

const v79 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));

v79.constructor;

class C83 {

    static p(a85, a86) {

        a86 = a85;

        return this;

    }

    static n(a88, a89) {

        class C90 extends F66 {

            #a = v72;

            [v74] = a88;

            static #g = this;

        }
FuzzerInjectionPoint(101);
        new C90();
FuzzerInjectionPoint(102);
        new C90();
FuzzerInjectionPoint(103);
        new C90();

        return v72;
FuzzerInjectionPoint(105);
    }

}

const v94 = new C83();

new C83();

new C83(v41, v55);
FuzzerInjectionPoint(110);
new Int8Array(1347059901);

const v102 = new Uint32Array(3127);

const v105 = new BigInt64Array(2455);

function f106() {

    return v102;

}

function f107(a108, a109, a110, a111) {

    const v131 = {

        get g() {

            const t0 = {};

            t0.h = v94;

            const v115 = {};

            class C117 {

                [3n];

            }

            function f118() {

            }

            Math.asin(f118);

            v115.h = v94;
FuzzerInjectionPoint(129);
            v115.c = this;

            const v121 = {};
FuzzerInjectionPoint(131);
            v121.h = v94;

            v121.c = this;

            v121.f = C83;

            const v122 = {};

            v122.EPSILON = v94;

            v122.c = this;
FuzzerInjectionPoint(137);
            v122.b = this;

            const v125 = 3 || 3;
FuzzerInjectionPoint(139);
            !this;

            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(141);
            6 >>> 3;

            Math.log(6);

            return v125 << v125;

        },

    };

    return v131;
FuzzerInjectionPoint(147);
}

let v132 = f107(1347059901, 1347059901, v105, v102);
FuzzerInjectionPoint(149);
f107(2455, 3127, BigInt64Array, v132);

f107(3127, 1347059901, f107, 2455);

const v135 = f106();

%PrepareFunctionForOptimization(f106);

f106();
FuzzerInjectionPoint(154);
const v137 = f106();

%OptimizeMaglevOnNextCall(f106);

let v138 = f106();
FuzzerInjectionPoint(157);
[v132,v138,...BigInt64Array] = v135;

new Uint32Array(v137, 2455, v138);

new Date();