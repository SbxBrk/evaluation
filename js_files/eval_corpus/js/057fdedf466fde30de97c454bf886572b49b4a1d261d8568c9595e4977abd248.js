
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [false,false,false];

const v2 = [v1,false];

const v3 = [false,v2,false];

function f4(a5) {

    const v13 = {

        n(a7, a8) {

            const t0 = {};

            t0.d = false;

            const v10 = {};

            v10.d = false;

            v10.h = a7;

            const v11 = {};

            v11.d = false;

            v11.h = a7;

            v11.e = a7;

            const v12 = {};

            v12.d = false;

            v12.h = a7;

            v12.c = this;

            return false;

        },

    };

    return v13;

}

f4(v1);

const v15 = f4(v3);

const v16 = f4(v3, v3, f4);

const v17 = [-1437439276,536870887,14,-4294967296];

const v18 = [-49927,1152044853,-560062223,-884,45563,268435440,-8,5];

const v19 = [536870889,-8,536870912,1073741824];

function F23(a25, a26, a27, a28) {

    if (!new.target) { throw 'must be called with new'; }

    this.g = a26;

    this.e = v3;

}

new F23(v16, "g", v17, v18);

new F23(v15, "g", v17, v19);

new F23(v15, "a", v1, v2);

let v34 = 4294967296;

8.392287677094101e+305 ^ 8.392287677094101e+305;

class C39 {

    #o(a41, a42) {

        let v40 = this;

        for (let v43 = 0; v43 < 55; v43++) {

            v40 += v40;

            const v44 = %WasmStruct();

        }

        super.e &= a41;

        v40.h ??= 441.0641350569722;

        return a41;

    }

    static set f(a46) {

        const v47 = %WasmArray();

        this[4];

        this <= v34;

        v34 = 1;

        const v50 = super.f;

        try {

            super.n(v50, v50, v50);

        } catch(e52) {

        }

    }

}

C39.f = C39;

const v53 = new C39();

const v54 = v53?.constructor;

try { new v54(); } catch (e) {}

const v56 = new C39();

const v57 = v56?.constructor;

try { new v57(); } catch (e) {}

new C39();

[-13.976302246538694,-6.597215313307487,-2.0,0.7302103676738428,585.3685520825643,Infinity,1000000.0];

[0.32321835130510934];

const v62 = [2.0,310.92363181408973,-329.30123350758595,-1.2468494670328855e+306,-1.0,0.5405606377519709,14.777436610533528,0.08516313532755715,1000000.0,-2.2250738585072014e-308];

-1n ^ -1n;

/O(ab)\1/dvs;

const v68 = /a$/ugy;

const v69 = /[(?:a+){0,0}]/usg;

("536870887").normalize();

function f75(a76, a77) {

    const v87 = {

        ["undefined"](a79, a80) {

            const v84 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

                0x01, 0x60, 0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

                0x05, 0x06, 0x01, 0x05, 0x02, 0xBA, 0xEC, 0x0C, 0x0D, 0x03,

                0x01, 0x00, 0x00, 0x06, 0x08, 0x01, 0x7F, 0x00, 0x41, 0xB5,

                0xAF, 0x7D, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30,

                0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

            ])));

            v84.exports;

            try { this(a77, v68, a76, this, a79); } catch (e) {}

            return v84;

        },

        d: "undefined",

        h: "undefined",

        ...a76,

        a: "atanh",

    };

    return v87;

}

f75(v69, "atanh");

f75(v68, "atanh");

const v90 = /\11/msgiy;

with (v90) {

    try { source(v90, v90); } catch (e) {}

}

const v93 = f75(v68, "p");

const v96 = new Int32Array(7);

function f98(a99) {

    function f101(a102) {

        ("undefined").trimLeft(a99, a102, a102, a102, ...v96, v93);

    }

    this.onmessage = f101;

    var c = this;

}

const v107 = [f75];

new Worker(f98, { arguments: v107, type: "function" });

new Uint8Array(1024);

const v114 = %WasmStruct();

try {

    f75(Worker, "p");

} catch(e116) {

}

new BigUint64Array(1000);

class C118 {

}

function f121(a122, a123) {

    const v124 = {

        [a122]: a122,

        d: WeakSet,

        [WeakSet]: a123,

        h: a122,

        [a123]: WeakSet,

        b: C118,

    };

}

f121();

const v128 = [];

class C131 {

}

function f133(a134, a135) {

    a134--;

    a135--;

    a134 ?? a134;

    const v139 = a135 ?? a135;

    v139 | v139;

    v139 + v139;

    const v142 = v139 ?? v139;

    v142 >>> v142;

    const v144 = {

        [a134]: a134,

        d: WeakSet,

        [WeakSet]: a135,

        h: a134,

        [a135]: WeakSet,

        b: v62,

    };

    v144[0] = v144;

}

const v146 = [-268435456,35055,-4294967297,561981768,-21132,-1];

const v147 = [16,-9007199254740991,268435440,-43214,1751605062];

const v148 = [-10897,4294967296,255,-36080,1,9,-1024];

v128[2] /= v128;

v146[1];

v147[1073741825] = -576n;

%VerifyType(v146);

delete v147.length;

try { v148.map(); } catch (e) {}

try {

    v148.entries();

} catch(e160) {

}

new BigInt64Array();

new BigInt64Array();

function f165() {

    return Uint8ClampedArray;

}

[f165];

15315n + 2147483648n;

const v168 = `4294967295${647512162n}1073741824${f165}bdP${1434125896n}d${v146}arguments`;

try {

    v168.localeCompare(v168);

} catch(e170) {

}

f165();

const v177 = { execution: "async", type: "minor" };

for (let v178 = 0; v178 < 5; v178++) {

    const t195 = "async";

    t195["p" + v178] = v178;

}

v177.execution;

gc(v177).finally(13);

constructor().constructor();

new Uint8Array();

class C192 {

    constructor(a194, a195) {

        const v197 = new Uint16Array(15, 268435456, -2);

        class C198 {

        }

        let [v199,,v200] = v197;

        v199 >> v199;

        const v202 = {};

    }

}

const v203 = new C192();

v203.a = v203;

const v204 = new C192();

v204.length = v204;