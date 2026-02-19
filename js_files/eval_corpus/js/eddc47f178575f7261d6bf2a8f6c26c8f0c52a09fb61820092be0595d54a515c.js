
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();

class C2 {

    static o(a4) {

        const v6 = Symbol.dispose;

        const v8 = {

            value: this,

            [v6]() {

                return WeakMap;

            },

        };

        using v9 = v8;

        return v1;

    }

    o(a11) {

        super.h = a11;

        try {

            new WeakMap(this);

        } catch(e13) {

        }

        return WeakMap;

    }

    65536;

    [v1] = WeakMap;

    p(a15, a16) {

        try { v1.get(C2); } catch (e) {}

        try {

            new WeakMap(this);

        } catch(e19) {

        }

        return WeakMap;

    }

    1417452334;

}

const v20 = new C2();

new C2();

new C2();

function f30(a31, a32, a33) {

    a32 ?? a32;

    const v36 = Array(a32);

    try { v36.some(Array); } catch (e) {}

    try { v36.find(a31); } catch (e) {}

    return f30;

}

const v39 = f30();

try { new v39(9007199254740990, f30, f30); } catch (e) {}

const v41 = v39(10, 10);

try { v41(v39, v20, 1073741823); } catch (e) {}

%OptimizeFunctionOnNextCall(f30);

const v43 = f30();

v43.c = v43;