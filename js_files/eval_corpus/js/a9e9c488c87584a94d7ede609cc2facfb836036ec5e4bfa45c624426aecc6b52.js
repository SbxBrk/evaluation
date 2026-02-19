
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

const v3 = new F0();

function f4() {

    return v3;

}

const v7 = [];

const v8 = { arguments: v7, type: "function" };

new Worker(f4, v8);

class C11 {

}

function f12(a13, a14) {

    const v19 = {

        ...a13,

        [v8](a16, a17, a18) {

            return a13;

        },

    };

}

f12();

f12(C11);

%OptimizeMaglevOnNextCall(f12);

f12();