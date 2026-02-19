
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v7 = {

        [-4.671966345529839e+307](a4) {

        },

        set c(a6) {

        },

    };

    return v7;

}

f1();

const v9 = f1();

v9[Symbol.toStringTag] = Float32Array;

class C12 {

    [f1] = v9;

}

const v13 = new C12();

function f14(a15, a16) {

    return a15;

}

const v19 = [v13];

new Worker(f14, { arguments: v19, type: "function" });