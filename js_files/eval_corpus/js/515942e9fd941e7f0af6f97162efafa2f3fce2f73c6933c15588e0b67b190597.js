
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #p(a5, a6, a7) {

        const v9 = Symbol.dispose;

        const v11 = {

            value: a7,

            [v9]() {

                return this;

            },

        };

        using v12 = v11;

        return a7;

    }

    [4] = 255;

    268435440;

    ["boolean"];

}

const v13 = new C3();

new C3();

new C3();

new Int32Array(135);

const v21 = new Int16Array(2681);

const v23 = new Int32Array(10);

try {

const t0 = 4;

t0(v23);

} catch (e) {}

try { v21.toSorted(); } catch (e) {}

Int32Array = Int32Array;

class C27 extends v13.constructor {

    2 = 2681;

}

new C27();