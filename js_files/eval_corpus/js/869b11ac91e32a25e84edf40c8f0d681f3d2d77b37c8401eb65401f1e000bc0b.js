
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {

    get d() {

        return this;

    },

};

const v3 = Symbol.toPrimitive;

const v5 = Math.max(Symbol);

function f6(a7, a8, a9) {

    const v10 = a7++;

    const v11 = Symbol.dispose;

    const v13 = {

        [v11]() {

        },

    };

    for (const v14 in v1) {

        a9 >>>= v5;

        function F15(a17, a18, a19) {

            if (!new.target) { throw 'must be called with new'; }

        }

        new F15(F15, v10, Symbol);

    }

    using v21 = v13;

    return a9;

}

try { f6(v3); } catch (e) {}

f6();

f6();

%OptimizeMaglevOnNextCall(f6);

f6();