
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    this.a = -2147483648;

}

const v3 = new F0();

const v4 = new F0();

const v5 = new F0();

const v6 = [4294967297,-1221195223,-1973613846,8,-1073741824,-256,6,-1,2147483648];

[268435441,-65535,5,129,2147483648,-9223372036854775808,1073741823];

const v8 = [-1562234854];

class C9 extends F0 {

    static #g;

    e = v5;

    constructor(a11, a12, a13, a14) {

        super();

        try {

            super.p(v5, F0, a13);

        } catch(e16) {

        }

    }

    static 6 = v6;

    #a;

    [F0];

    #c = v8;

}

const v17 = new C9(v3, v3, v3, v3);

new C9(v3, v4, v5, v17);

const v19 = new C9(v17, v4, v17, v5);

const v20 = [v5,v6,v19,v5];

const v21 = [v6,v8,v5];

[v6,v3,v20,C9,v21];

const v23 = [];

let v24 = 118;

new Int8Array(v24);

try { new Uint16Array(v24, v23, Uint16Array); } catch (e) {}

const v30 = new Uint16Array();

v30[594] = v30;

BigUint64Array.f = BigUint64Array;

new BigUint64Array();

const v35 = Symbol.iterator;

const v44 = {

    [v35]() {

        let v37 = 10;

        const v43 = {

            next() {

                v37--;

                const v41 = v37 == 0;

                return { done: v41, value: v37 };

            },

        };

        return v43;

    },

};

-1772302001;

-70238.64490106504 - -70238.64490106504;

-1607004073 >> -1607004073;

function f57(a58, a59, a60, a61) {

    const v71 = {

        __proto__: v3,

        c: v20,

        h: a60,

        ...v21,

        d: 536870912,

        m(a63, a64) {

            switch (4294967295) {

                case -70238.64490106504:

                    a59();

                    break;

            }

        },

        p(a68, a69) {

            1772302001 % a69;

            super.a = 1772302001;

            this[536870912] = a69;

            return a58;

        },

    };

    v24 = a59;

    v24.e &= 2147483649;

}

16 | 16;

function f79(a80, a81, a82) {

    const v83 = %WasmStruct();

}

try {

} catch(e86) {

}

const v88 = new Worker(f79, { type: "function" });

try { v88.getMessage(); } catch (e) {}

class C90 extends f79 {

}