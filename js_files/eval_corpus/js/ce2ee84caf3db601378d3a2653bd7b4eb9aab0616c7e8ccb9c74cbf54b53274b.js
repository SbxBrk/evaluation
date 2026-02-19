
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    this.c = 15;

    this.e = 15;

    this.b = 15;

}

const v3 = new F0();

const v4 = new F0();

const v5 = new F0();

v5.c = v5;

function f6(a7) {

    const v13 = {

        valueOf(a9) {

            const v10 = %WasmStruct();

            super.e;

            v4 ^ F0;

            a7[F0] &&= v10;

            return v3;

        },

        ...v4,

        __proto__: a7,

        a: v4,

        c: v4,

    };

    return v13;

}

f6(v5);

f6(v4);

f6(v5);

BigInt64Array.prototype = BigInt64Array;

new BigInt64Array(83);

let v20 = 7;

v20++;

try { Int32Array.from(v5); } catch (e) {}

new Int32Array(v20);

new Int8Array(2025);

-1311942809 | -1311942809;

const v31 = -1311942809 - -1311942809;

v31 !== v31;

const v35 = Uint32Array.from(Int8Array);

v35[2] = v35;

function f36(a37) {

    const v39 = this?.externalizeString;

    try { new v39(); } catch (e) {}

    const v41 = this.decodeURIComponent(99);

    const t45 = this.Map;

    const v43 = new t45();

    try { v43.set(v20, v35); } catch (e) {}

    v43.keys("symbol", v41, v41, v31);

    const v46 = this.console;

    try { v46.time(); } catch (e) {}

    try { v46.assert(); } catch (e) {}

    return this;

}

const v49 = f36("symbol");

const v51 = v49.AggregateError(v35)?.constructor;

try { new v51(f36, 83); } catch (e) {}

let v53 = new WebAssembly.Global({ value: "i32", mutable: true }, -401581884);

const v54 = v53.type(v53, v53);

v54.value = v54;

const v55 = v49.TypeError;

try { new v55(83); } catch (e) {}

v55.isError(v31);

f36();

%OptimizeFunctionOnNextCall(f36);

f36(99);