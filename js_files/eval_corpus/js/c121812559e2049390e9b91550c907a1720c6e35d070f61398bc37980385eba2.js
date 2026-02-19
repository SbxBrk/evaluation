
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;

function f3(a4, a5, a6) {

    a4++;

    const v8 = Symbol.dispose;

    const v10 = {

        [v8]() {

        },

    };

    using v11 = v10;

    a6++;

    return { ..."undefined" };

}

try { f3(v1); } catch (e) {}

f3();

f3();

%OptimizeMaglevOnNextCall(f3);

f3();