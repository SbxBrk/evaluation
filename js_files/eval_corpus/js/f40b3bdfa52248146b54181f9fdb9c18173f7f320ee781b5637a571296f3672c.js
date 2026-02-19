
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {

    if (!new.target) { throw 'must be called with new'; }

}

const v4 = [F0,F0,F0,F0,F0];

function f5(a6, a7) {

    function f8(a9, a10) {

        a9.length = a9;

        ArrayBuffer.b = ArrayBuffer;

        v4.__proto__ = "string";

        const v15 = Symbol.dispose;

        v15.description;

        Symbol.for();

        const v19 = {

            [v15]() {

                return v15;

            },

        };

        using v20 = v19;

        const v21 = new ArrayBuffer(a9, a9);

        new F0(a6, a7, v21, ..."-65536", ArrayBuffer);

        v21[1];

        const v25 = new DataView(v21, a7);

        try { v25.setFloat16(); } catch (e) {}

        return f5;

    }

    const v27 = f8(f8);

    v27.bind(v27, f5);

    f8(f5, a6);

}

const v30 = f5();

f5();

%OptimizeFunctionOnNextCall(f5);

f5(v30, v4);