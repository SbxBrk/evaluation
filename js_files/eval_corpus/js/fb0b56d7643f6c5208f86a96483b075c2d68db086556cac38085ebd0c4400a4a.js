
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f7() {

    return gc(Array(1820));

}

-6124n >> -6124n;

class C16 {

}

try { new C16(); } catch (e) {}

for (let v18 = 0; v18 < 5; v18++) {

    -v18;

    try { ("p").blink(); } catch (e) {}

    const v22 = "p" + v18;

    const v23 = v22 == v22;

    v23 || v23;

    C16[v22] = v18;

}

const v27 = new Int16Array(129);

try { v27.findIndex(1073741824n); } catch (e) {}

new Uint8Array(4092);

14 - 14;

new Float64Array(14);

function f37(a38, a39, a40) {

    const v41 = %WasmStruct();

}

try { new f37(Uint8Array, 2147483649n, 2147483649); } catch (e) {}

function f43(a44) {

}

f43 * 4092;

new Float64Array(6);

try { new Worker(); } catch (e) {}

const v52 = {

    type: "function",

    type: "function",

    536870889: v27,

    a: f7,

    execution: "function",

    type: "function",

};

function F53() {

    if (!new.target) { throw 'must be called with new'; }

    Object.defineProperty(this, "d", { configurable: true, enumerable: true, value: F53 });

    this.d = this;

    this.h = -4294967297;

    this.b = -4294967297;

    this.d = -4294967297;

}

const v56 = new F53();

const v57 = v56?.d;

try { new v57(); } catch (e) {}

const v59 = new F53();

const v60 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];

function f61() {

    v60 & v60;

    Symbol.hasInstance = Symbol;

    const v64 = Symbol.toPrimitive;

    const v65 = /Jabc|def/mdsgy;

    const v66 = /a(?!bbb|bb)c*/vgiy;

    const v77 = {

        m(a68, a69, a70) {

            a69.dotAll;

            a70 ?? a70;

            function f73() {

                return f61;

            }

            function f74(a75) {

            }

            Object.defineProperty(v64, "g", { enumerable: true, get: f73, set: f74 });

            v66();

        },

    };

    const v78 = v77?.__defineGetter__;

    try { new v78(v56, v59); } catch (e) {}

    try { v77.m(v65, v66); } catch (e) {}

    return f61;

}

f61.caller = f61;

%OptimizeMaglevOnNextCall(f61);

const v81 = new Worker(f37, v52);

const v82 = v81.getMessage();

v82 ?? v82;