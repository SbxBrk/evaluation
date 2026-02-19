
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3) {

    a2.isPrototypeOf(a2);

    const v5 = [2323,-65537,-65536,-12,-3];

    --a2;

    const v8 = Symbol.dispose;

    const v10 = {

        [v8]() {

        },

    };

    using v11 = v10;

    v5.includes(-16887n, [-15,65536,-9223372036854775808]);

    return {};

}

const v16 = f1(C0);

class C17 {

    constructor(a19, a20) {

        this.e(a19);

        %OptimizeFunctionOnNextCall(f1);

    }

    e = f1;

}

new C17(v16);

new C17(C0);