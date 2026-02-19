
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static #toString(a4, a5) {

    }

}

const v6 = new C2();

function f8() {

    const v9 = [536870912,4];

    const v11 = Symbol.dispose;

    const v12 = {};

    using v13 = v12;

    for (let [i18, i19] = (() => {

            try { v6.n(v12, 10, v13); } catch (e) {}

            v9[0];

            return [0, 10];

        })();

        (() => {

            const v20 = i18 !== i18;

            v20 && v20;

            return i18;

        })();

        ) {

    }

    const v26 = v9 ?? v9;

    v26 ?? v26;

    for (const v28 of v9) {

        v28 - v28;

        v11 ?? v11;

        const v34 = {

            p(a32, a33) {

            },

        };

    }

    return f8;

}

const t34 = f8();

t34();

%OptimizeMaglevOnNextCall(f8);

f8();