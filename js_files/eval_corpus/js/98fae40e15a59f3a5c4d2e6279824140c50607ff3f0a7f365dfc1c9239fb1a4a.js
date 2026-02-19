
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = "g";

class C3 {

    constructor(a5, a6) {

        let v4 = this;

        v4 + v2;

        Math.sign(--v2);

        Math.atanh(v2);

        let v13 = --v4;

        +v13;

        v13--;

    }

}

const v16 = new C3(v2, -1e-15);

const v17 = new C3(v2, v2);

const v18 = new C3(v16, C3);

function f19(a20, a21) {

    const v24 = {

        ...a20,

        get f() {

            super[v2];

            C3.e = this;

            return v16;

        },

        ...v17,

        a: a20,

        c: a20,

        __proto__: v18,

        b: v17,

    };

    return v24;

}

f19(f19(f19(v18, v18), v16), v17);

const v28 = [];

let v29 = 118;

const t34 = "1073741823";

delete t34.length;

([1.0,-2.0,3.0,6.3595040005971555,-1000000.0,0.27451582260192675,-1000000.0,-4.7121362622172316e+306,-1000000.0]).sort(Array);

new Int8Array(v29);

try { new Uint16Array(v29, v28, Uint16Array); } catch (e) {}

const v40 = new Uint16Array(1381);

v40[594] = v40;

BigUint64Array.f = BigUint64Array;

new BigUint64Array(11);

-1772302001;

-70238.64490106504 - -70238.64490106504;

-1607004073 >> -1607004073;

function f56(a57, a58, a59, a60) {

    const v70 = {

        m(a62, a63) {

            switch (4294967295) {

                case -70238.64490106504:

                    a58(a60, f56, 4294967295);

                    break;

            }

        },

        p(a67, a68) {

            1772302001 % a68;

            super.a = 1772302001;

            this[536870912] = a68;

            return a57;

        },

    };

    v29 = a58;

    v29.e &= 2147483649;

}

16 | 16;

function f79(a80, a81, a82) {

    a81 + a81;

    let v86 = new WebAssembly.Global({ value: "i32", mutable: false }, -11);

    const v87 = %WasmStruct();

}

f79("function", 2.072569364505632e+307, 2147483649);

try {

} catch(e91) {

}

const v93 = new Worker(f79, { type: "function" });

try { v93.getMessage(); } catch (e) {}

class C95 extends f79 {

}