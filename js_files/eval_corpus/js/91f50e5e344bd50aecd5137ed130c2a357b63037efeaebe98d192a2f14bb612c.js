
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

let v1 = 1.407589758841233e+307;

class C4 extends WeakSet {

}

const v5 = new C4();

function f6(a7, a8, a9) {

    const v13 = new Proxy(C0, {});

    v5[6] = v5;

    v1 = 10;

    const v15 = Symbol.dispose;

    const v17 = {

        [v15]() {

            return v15;

        },

    };

    using v18 = v17;

    return v13;

}

const v19 = f6();

const v20 = f6();

v5[v20] >>= -8.04792996279193;

%OptimizeFunctionOnNextCall(f6);

f6(v20, v19, v19);