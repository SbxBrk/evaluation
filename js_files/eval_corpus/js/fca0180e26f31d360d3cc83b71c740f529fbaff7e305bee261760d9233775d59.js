
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/O(ab)\1/dvs;

const v1 = /a$/ugy;

const v2 = /[(?:a+){0,0}]/usg;

("536870887").normalize();

function f8(a9, a10) {

    const v20 = {

        ["undefined"](a12, a13) {

            const v17 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x04,

                0x01, 0x60, 0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

                0x05, 0x06, 0x01, 0x05, 0x02, 0xBA, 0xEC, 0x0C, 0x0D, 0x03,

                0x01, 0x00, 0x00, 0x06, 0x08, 0x01, 0x7F, 0x00, 0x41, 0xB5,

                0xAF, 0x7D, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30,

                0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

            ])));

            v17.exports;

            try { this(a10, v1, a9, this, a12); } catch (e) {}

            return v17;

        },

        d: "undefined",

        h: "undefined",

        ...a9,

        a: "atanh",

    };

    return v20;

}

f8(v2, "atanh");

f8(v1, "atanh");

const v23 = f8(v1, "p");

const v26 = new Int32Array(7);

function f28(a29) {

    function f31(a32) {

        ("undefined").trimLeft(a29, a32, a32, a32, ...v26, v23);

    }

    this.onmessage = f31;

    var c = this;

}

const v37 = [f8];

new Worker(f28, { arguments: v37, type: "function" });

new Uint8Array(1024);

const v44 = %WasmStruct();

try {

    f8(Worker, "p");

} catch(e46) {

}

new BigUint64Array(1000);

class C48 {

}

function f51(a52, a53) {

    const v54 = {

        [a52]: a52,

        d: WeakSet,

        [WeakSet]: a53,

        h: a52,

        [a53]: WeakSet,

        b: C48,

    };

}

f51();

const v58 = [];

const v62 = [-268435456,35055,-4294967297,561981768,-21132,-1];

const v63 = [16,-9007199254740991,268435440,-43214,1751605062];

const v64 = [-10897,4294967296,255,-36080,1,9,-1024];

v58[2] /= v58;

v62[1];

v63[1073741825] = -576n;

%VerifyType(v62);

delete v63.length;

try { v64.map(); } catch (e) {}

try {

    v64.entries();

} catch(e76) {

}

new BigInt64Array();

new BigInt64Array();

function f81() {

    return Uint8ClampedArray;

}

[f81];

15315n + 2147483648n;

const v84 = `4294967295${647512162n}1073741824${f81}bdP${1434125896n}d${v62}arguments`;

try {

    v84.localeCompare(v84);

} catch(e86) {

}

f81();

const v93 = { execution: "async", type: "minor" };

for (let v94 = 0; v94 < 5; v94++) {

    const t95 = "async";

    t95["p" + v94] = v94;

}

v93.execution;

gc(v93).finally(13);

constructor().constructor();

const v103 = new Uint8Array(255);

v103.find(f51);