
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    let v2;

    try { v2 = new Symbol(Symbol); } catch (e) {}

    const v3 = Symbol.dispose;

    const v5 = {

        [v3]() {

        },

    };

    using v6 = v5;

    v2 && ((undefined >>> undefined) != v2);

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();