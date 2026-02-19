
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v15 = {

        [-0.0]: "sign",

        1073741825: "sign",

        ..."sign",

        ["sign"](a5) {

            function f6(a7, a8) {

                (a8 + -0.0) & 20409;

                return a5;

            }

            f6(this, a5);

            return f6;

        },

    };

    return v15;

}

f0();

f0();

const v18 = f0();

v18[1073741825] = v18;

function f19() {

    return f0;

}

try { ("MIN_VALUE").valueOf(); } catch (e) {}

function f27(a28, a29) {

    const v49 = {

        e: "M",

        set b(a31) {

            f0();

            function f33(a34, a35) {

                const v37 = Symbol.iterator;

                const v46 = {

                    [v37]() {

                        let v39 = 10;

                        const v45 = {

                            next() {

                                v39--;

                                const v43 = v39 == 0;

                                return { done: v43, value: v39 };

                            },

                        };

                        return v45;

                    },

                };

            }

            new Promise(f33);

        },

    };

    const v50 = v49?.__defineGetter__;

    try { new v50(-256n, a29); } catch (e) {}

    return v49;

}

f27(65535n, "string");

const v53 = f27(65535n, "M");

f27(65535n, v18);

undefined ?? undefined;

let v60 = new WebAssembly.Memory({ initial: 9, maximum: 14699, address: 'i32' });

let v61;

try { v61 = v60.grow(Int8Array); } catch (e) {}

v61 ?? v61;

function f64(a65, a66, a67) {

    try { a65.lastIndexOf(a65); } catch (e) {}

    a66 ?? a66;

    try { a67.grow(65535n); } catch (e) {}

    let v71;

    try { v71 = a67.type(); } catch (e) {}

    v71.address = v71;

    const v72 = a67++;

    v72 >>> v72;

    try { new Set(); } catch (e) {}

    const v76 = new Set();

    const v77 = [3.0,0.3833305046268378,5.0,538.6410799545085,1000000000.0,-1000000000000.0,0.42671610529362636];

    const v78 = v77?.reduceRight;

    try { new v78("toString"); } catch (e) {}

    const v80 = [-0.0,-1000000000.0,-4.104578421082294,272697.5454249114,2.0,785016.518775908,0.8739663641742147,-1e-15,0.0];

    try { v80.includes("toString"); } catch (e) {}

    const t76 = "unshift";

    t76[1] = "unshift";

    v80["unshift"](Float64Array, v77);

    [0.5093363633504279,-2.220446049250313e-16,-770140.2550840684,-1.6419775390635512e+308,-1e-15,1.0,-3.0,-1.7435584940026449e+308];

    function f85(a86, a87, a88, a89) {

        a88.pop();

        const v91 = { ...v76 };

    }

    f85.length = f85;

}

const v92 = f64("toString", undefined, v60);

v92 ?? v92;

%OptimizeMaglevOnNextCall(f64);

const v94 = new Int8Array(732);

let v95 = 128;

v95 | v95;

try { new Float64Array(732, undefined, Int8Array); } catch (e) {}

const v99 = new Float64Array(v95);

const v101 = this?.TypeError;

v101.g = v101;

try { new v101(f64); } catch (e) {}

const v103 = this.console;

try { v103.time(); } catch (e) {}

try { v103.profile(); } catch (e) {}

const v106 = v103.profileEnd();

v106 ?? v106;

let v108 = "bigint";

("pop")[1];

const v124 = {

    3: v94,

    ..."toString",

    __proto__: v94,

    g: "pop",

    valueOf(a113, a114) {

        super.a;

        %VerifyType(v94);

    },

    valueOf(a117, a118) {

        Object.defineProperty(v92, "c", { writable: true, get: f19, set: f19 });

        return v92;

    },

    [v95]: 255,

    e: v108,

    o(a120, a121) {

        return v108;

    },

    [255](a123) {

        v108 &= v108;

    },

    c: "pop",

    f: "pop",

    b: v108,

};

v124[54] = v124;

const v125 = typeof v99;

("bigint")[5];

let v128 = 2098;

const v129 = v128--;

v129 + v129;

new BigUint64Array(v128);

function f133() {

    const v135 = [4,-61572,9,1957989437,1073741824,128,-2];

    for (let v136 = 0; v136 < 5; v136++) {

        let v137 = v136 - v136;

        v137--;

        const v140 = ([v135,-163530867,v135]).pop();

        let v141;

        try { v141 = v140.findLastIndex(Float64Array); } catch (e) {}

        v141 ?? v141;

    }

    return -163530867;

}

f133();

const v144 = f133();

v144 - v144;

v125 === "bigint";

v94.buffer &= 732;

v95 |= v95;

const v148 = 127 !== 127;

v148 || v148;

Int16Array.a = Int16Array;

const v151 = new Int16Array(127);

-1000.0 + -1000.0;

173 >>> 173;

try { Int8Array.bind(v53); } catch (e) {}

v151.length ||= -1000.0;

v94.length >>= 127;

47943n % 47943n;

6n ^ 6n;

function f166() {

}

f166.caller = f166;

const v167 = [4096,13,1024,129,1199911847,10,-11,9];

const v168 = {};

v168.b = v168;

v168.set = f166;

const v170 = new Proxy(v167, v168);

let v171;

try { v171 = v170.pop(); } catch (e) {}

v171 ?? v171;

const v173 = v171 ?? v171;

v173 ?? v173;

const v175 = new Int8Array(173);

v175[26] = v175;

const v176 = v175.lastIndexOf(753.8442648431521);

const v177 = v176 - v176;

v177 >>> v177;