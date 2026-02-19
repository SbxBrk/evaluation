
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

const v1 = f0();

function f2() {

    return f2;

}

async function* f3(a4, a5) {

    for (let i = 0; i < 5; i++) {

        return f2;

    }

    v1[f2] = f2;

    const v8 = {

        [Symbol]() {

            return a5;

        },

    };

    await using v9 = v8;

    return v9;

}

f3(f3(), f2);

%OptimizeMaglevOnNextCall(f3);

f3();