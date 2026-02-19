
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/Lrxyz?/mdvi;

class C1 {

}

new C1();

function F3() {

    if (!new.target) { throw 'must be called with new'; }

    Date.parse();

}

let v7 = 4294967297;

function F8(a10, a11) {

    if (!new.target) { throw 'must be called with new'; }

}

function f12(a13, a14) {

    const v16 = Symbol.dispose;

    const v20 = {

        [v16]() {

            class C19 {

            }

        },

    };

    using v21 = v20;

}

let v22 = [5.0,1.086302118340775e+308,-4.0,1000000000.0,NaN,-8.028061503276937e+307];

for (let i = 0; i < 100; i++) {

    const t24 = 3;

    t24.valueOf = v7;

    Math.cos(-4.0);

    --v7;

    ~F3;

    F8 | 3;

    class C30 {

    }

    ++v22;

}