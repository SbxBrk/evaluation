
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function f2(a3) {

    const v6 = {

        [F0](a5) {

        },

    };

    return v6;

}

const v7 = f2(F0);

const v10 = new Proxy(v7, { ownKeys: f2 });

function f11(a12, a13) {

    a12 === F0;

    return a12;

}

const v17 = [F0,v10];

new Worker(f11, { arguments: v17, type: "function" });