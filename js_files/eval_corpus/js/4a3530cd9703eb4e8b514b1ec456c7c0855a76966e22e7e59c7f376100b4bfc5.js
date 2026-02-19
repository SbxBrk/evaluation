
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /a(?=bbb|bb)cb+/mudgiy;

function f1() {

    class C3 {

    }

    const v4 = { ...v0, ...C3 };

    const v5 = Symbol.dispose;

    const v7 = {

        [v5]() {

        },

    };

    using v8 = v7;

    return v8;

}

f1();

f1();

%OptimizeMaglevOnNextCall(f1);

f1();