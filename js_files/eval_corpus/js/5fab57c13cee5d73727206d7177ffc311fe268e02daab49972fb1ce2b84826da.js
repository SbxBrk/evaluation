
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {

    if (!new.target) { throw 'must be called with new'; }

}

const v4 = [F0,F0,F0];

let v5 = 64;

v5--;

function f7(a8, a9) {

    function f10(a11, a12) {

        a11.length = a11;

        ArrayBuffer.b = ArrayBuffer;

        v4.__proto__ = "string";

        const v17 = Symbol.dispose;

        v17.description;

        Symbol.for();

        const v21 = {

            value: v5,

            [v17]() {

                return v17;

            },

        };

        using v22 = v21;

        const v23 = new ArrayBuffer(a11, a11);

        new F0(a8, a9, v23, ..."-65536", ArrayBuffer);

        v23[1];

        const v27 = new DataView(v23);

        try { v27.setFloat16(); } catch (e) {}

        return f7;

    }

    f10(f10).bind();

    f10(f7, a8);

    return F0;

}

f7(v4, v4);

f7();

%OptimizeFunctionOnNextCall(f7);

f7();