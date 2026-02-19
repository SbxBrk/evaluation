
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array(2);

new Int32Array(8);

try { Uint16Array.of(); } catch (e) {}

const v9 = new Uint16Array(64);

function f10(a11, a12) {

    a11--;

    a12 - a12;

    const v24 = {

        ...a12,

        [a12]: 2,

        ...v9,

        ...v9,

        c: a12,

        n(a16, a17) {

            this[a12] = a12;

            Int32Array ** v9;

            Math.tanh(a11);

            Math.log(Int32Array / 44308);

            return v9;

        },

    };

    return v24;

}

const v25 = f10(8, 2);

const v26 = f10(8, Uint8Array);

f10(8, v25);

function f28(a29, a30, a31) {

    const v33 = this.Float16Array;

    try { new v33(Int32Array, Uint8Array, Int32Array); } catch (e) {}

    const v36 = new Uint32Array(v33, a31, a30);

    v36.entries();

    function f38() {

        return v36;

    }

    f38.d = f38;

    const v39 = new v33(f28, Uint32Array);

    const v40 = v39.entries();

    v40.next(v40).value;

    return f28;

}

f28.prototype;

const v44 = f28(f28, f28, f28);

try { v44(Uint8Array, 2, v26); } catch (e) {}

const v46 = v44();

%OptimizeFunctionOnNextCall(f28);

f28(f28, v46, v44);