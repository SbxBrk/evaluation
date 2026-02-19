
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

let v2;

try { v2 = F0(); } catch (e) {}

let v5 = new Uint16Array(127);

function f7(a8) {

    v2++;

    const v13 = v5 << 0;

    const v14 = ++v5;

    const v15 = Math.trunc(v13);

    Math.imul(v14, v5);

    const v17 = Symbol.dispose;

    const v19 = {

        [v17]() {

        },

    };

    using v20 = v19;

    class C21 {

        d;

        static #h;

        static [Int16Array] = 0;

    }

    return v15;

}

f7(v5);

f7(f7);

%OptimizeFunctionOnNextCall(f7);

f7(v5);