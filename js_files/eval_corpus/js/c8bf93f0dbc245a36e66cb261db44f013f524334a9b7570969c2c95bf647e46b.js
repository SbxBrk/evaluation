
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(2);

const v5 = new Int32Array(8);

let v8;

try { v8 = Uint16Array.of(); } catch (e) {}

const v9 = new Uint16Array(64);

function f10(a11, a12) {

    const v13 = a11--;

    a12 - a12;

    const v30 = {

        ...a12,

        [a12]: 2,

        ...v9,

        ...v9,

        c: a12,

        n(a16, a17) {

            for (let v18 = 0; v18 < 100; v18++) {

                f10(f10, a17);

            }

            v2[a17] = a12;

            try {

                new Uint16Array(v5, 64, 2);

            } catch(e21) {

            }

            this[a12] = a12;

            try {

                v9.reduce(f10, Int32Array);

            } catch(e24) {

            }

            v8 = Uint16Array;

            v13 ** v9;

            Math.tanh(a11);

            Math.log(Int32Array / 44308);

            return v9;

        },

    };

    return v30;

}

const v31 = f10(8, 2);

const v32 = f10(8, 64);

f10(v32, v31);

function f34(a35, a36, a37) {

    const v39 = this.Float16Array;

    try { new v39(Int32Array, Uint8Array, a36); } catch (e) {}

    const v42 = new Uint32Array(v39, a37, a36);

    v42.entries();

    function f44() {

        return v42;

    }

    f44.d = f44;

    const v45 = new v39(f34, Uint32Array);

    v45.entries().next(v45).value;

    return f34;

}

f34.prototype;

const v50 = f34(f34, f34, f34);

try { v50(Uint8Array, 2, v32); } catch (e) {}

v50();

%OptimizeFunctionOnNextCall(f34);

f34(f34, v32, v50);

const v54 = %WasmArray();

f10(f34, v32);