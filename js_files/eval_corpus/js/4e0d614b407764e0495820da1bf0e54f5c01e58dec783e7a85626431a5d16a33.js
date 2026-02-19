
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;

function f3(a4, a5, a6) {

    a4++;

    a4++;

    const v9 = Symbol.dispose;

    const v11 = {

        [v9]() {

        },

    };

    using v12 = v11;

    a6++;

    const v14 = { ..."undefined" };

    return v1;

}

try { f3(v1); } catch (e) {}

f3();

f3();

%OptimizeMaglevOnNextCall(f3);

f3();