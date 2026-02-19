
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Map();

const v4 = v3.entries();

function f5(a6, a7, a8) {

    const t3 = ({}).constructor;

    t3(v4);

    return a8;

}

f5();

const v13 = f5();

%OptimizeFunctionOnNextCall(f5);

f5(Map, Map, v13);

new Int16Array(1515);

new Int8Array(10);

new Int16Array(9);

function f22(a23, a24) {

    const v35 = {

        1024: a23,

        n(a26, a27, a28, a29) {

            this.g -= a27;

            return gc({ execution: "async", type: "major" });

        },

        [9]: a23,

    };

    return v35;

}

f22(1515, 9);

f22(1515, 10);

f22(9, 10);

new WeakSet();

class C44 {

    constructor(a46, a47) {

        a47 << a47;

        try { ("g").replaceAll(); } catch (e) {}

        "g" - "g";

        Math.atanh();

        +this;

        this ^ this;

    }

}

C44.prototype;

const v57 = new C44();

try { v57(); } catch (e) {}

("g").__proto__;

try { C44(); } catch (e) {}

function f61(a62, a63) {

    try { a62(); } catch (e) {}

    const t46 = a63?.constructor;

    new t46();

    const v69 = {

        ...a62,

        get f() {

            "g" ?? "g";

            C44.e = this;

            return v57;

        },

        ..."g",

        a: a62,

        c: a62,

        __proto__: C44,

        b: "g",

    };

    return v69;

}

f61.toString();

f61.b = f61;

f61(f61, "g");

([]).keys();

let v74 = 118;

v74 << v74;

const t68 = "1073741823";

delete t68.length;

const v78 = [1.0,-2.0,3.0,6.3595040005971555,-1000000.0,0.27451582260192675,-1000000.0,-4.7121362622172316e+306,-1000000.0];

v78.sort();

new Int8Array();

new Uint16Array();

v78[594] = v78;

BigUint64Array.f = BigUint64Array;

~1772302001;

-70238.64490106504 - -70238.64490106504;

-1607004073 >> -1607004073;

-4294967295;

function f101(a102, a103, a104, a105) {

    const v122 = {

        m(a107, a108) {

            switch (4294967295) {

                case -70238.64490106504:

                    a103();

                    break;

            }

        },

        p(a112, a113) {

            1772302001 % a113;

            function f115(a116, a117) {

                return { e: 1381 };

            }

            f115();

            f115();

            f115();

            super.a = 1772302001;

            this[536870912] = a113;

            return a102;

        },

    };

    v74 = a103;

    a103.e &= 2147483649;

}

16 * 16;

16 | 16;

function f132(a133, a134, a135) {

    a134 + a134;

    let v139 = new WebAssembly.Global({ value: "i32", mutable: false }, -11);

    const v140 = %WasmStruct();

    let v142 = 915584843;

    v142--;

    const v146 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

        0x01, 0x04, 0x82, 0xE2, 0x01, 0x06, 0x0D, 0x01, 0x7C, 0x00,

        0x44, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x08, 0xC0, 0x0B,

        0x07, 0x07, 0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09,

        0x01, 0x00, 0x0A, 0x01, 0x00,

    ])));

    v146.exports;

    268435456 + 268435456;

}

try {

} catch(e152) {

}

const v154 = new Worker(f132, { type: "function" });

v154.getMessage();

class C156 extends f132 {

}