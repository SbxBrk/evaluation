
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigUint64Array(1024);

new Uint32Array(1000);

new Int32Array(8);

let v12 = 257n;

function f13(a14, a15, a16) {

    BigInt(-0.0);

    return a16;

}

const v20 = f13(f13, f13, f13);

f13(v20, f13(v20, v20, v20), v20);

let v24 = 5n;

const v25 = [0.6725005291318426,3.8556513793393847,-2.220446049250313e-16,-2.475054522618711,-6.9533379325071465,-101.09025255395716,238802.54189278628];

let v26 = [1.5885433147130076e+308,1000000000000.0,0.7949463002825784];

const v27 = [2.842829945298072e+307,NaN,-902.626936183657,363.2382514133185,Infinity,5.591466619812313e+307,0.3188139342228441,-3.1862918018710175e+307,4.745227074771833];

try { new WeakMap(); } catch (e) {}

const v30 = new WeakMap();

class C31 {

    3;

    static {

        let v33 = -3.603079196103627;

        ({"f":v12,"g":v33,"length":v24,} = v27);

        ({"b":v26,} = this);

    }

    static [-37884n];

    static #b;

}

try { new C31(); } catch (e) {}

const v37 = new C31();

v37[3] = v37;

const v38 = new C31();

new C31();

let v44 = new WebAssembly.Memory({ initial: 9, maximum: 14699, address: 'i32' });

const v45 = v44?.constructor;

try { new v45(v38); } catch (e) {}

let v47;

try { v47 = v44.grow(Int8Array); } catch (e) {}

v47 ?? v47;

function f50(a51, a52, a53) {

    a53.buffer = a53;

    let v54;

    try { v54 = a53.type(); } catch (e) {}

    v54.b = v54;

    const v55 = v24++;

    v55 >>> v55;

    const v58 = new Set();

    const v59 = [3.0,0.3833305046268378,5.0,538.6410799545085,1000000000.0,-1000000000000.0,0.42671610529362636];

    try { v59.slice(v58, v58); } catch (e) {}

    const v61 = [-0.0,-1000000000.0,-4.104578421082294,272697.5454249114,2.0,785016.518775908,0.8739663641742147,-1e-15,0.0];

    try { v61.fill(v26); } catch (e) {}

    let v63;

    try { v63 = v61.includes("toString"); } catch (e) {}

    v63 && v63;

    try { ("unshift").charCodeAt("unshift"); } catch (e) {}

    v61["unshift"](Float64Array, v59);

    [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];

    function f69(a70, a71, a72, a73) {

        a72.pop();

        const v75 = { ...v58 };

    }

    f69.length = f69;

}

const v76 = f50("toString", undefined, v44);

v76 ?? v76;

%OptimizeMaglevOnNextCall(f50);

const v78 = new Int8Array(732);

const v80 = 128 | 128;

v80 - v80;

try { new Float64Array(732, undefined, Int8Array); } catch (e) {}

new Float64Array(128);

this.length;

const v87 = v44?.TypeError;

v87 ?? v87;

try { new v87(f50); } catch (e) {}

v25.constructor;

new Uint8Array("8");

constructor(constructor, constructor, constructor, constructor, constructor);

const v96 = this.console;

try { v96.profile(); } catch (e) {}

try { v96.profile(); } catch (e) {}

const v99 = v96.profileEnd();

v99 ?? v99;

let v101 = "bigint";

v101[3];

const v104 = (732)[1];

v104 ?? v104;

const v119 = {

    3: v78,

    ..."pop",

    a: v80,

    get a() {

        return v12;

    },

    ..."toString",

    __proto__: v78,

    g: "pop",

    valueOf(a109, a110) {

        super.a;

        function f112() {

            return {};

        }

        %VerifyType(v78);

    },

    e: v101,

    o(a115, a116) {

        return v101;

    },

    [255](a118) {

        v101 &= v101;

    },

    c: v30,

    f: v27,

    b: v101,

};

v119[7] = v119;

new BigUint64Array(v87);

function f122() {

    for (let v123 = 0; v123 < 5; v123++) {

    }

}

function f125() {

}

const v126 = {};