
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /W/dsgi;

function f2(a3) {

    const v7 = {

        [-4294967295](a5) {

        },

        get b() {

            return a3;

        },

    };

    const v9 = Symbol.dispose;

    const v11 = {

        [v9]() {

        },

    };

    using v12 = v11;

    v7.f = v7;

    class C13 {

    }

    const v15 = new Map();

    const v16 = [v15,Map,v15];

    [v16,v16,Map,v16,v16];

    const v18 = /MjL/mdvi;

    class C19 {

        static set d(a21) {

        }

    }

    v18[4] = v0;

    return a3;

}

const v22 = f2();

f2();

%OptimizeFunctionOnNextCall(f2);

f2(v22);