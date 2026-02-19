
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6() {

}

class C8 {

}

function f9(a10, a11) {

    for (let v12 in C8) {

        let v13 = --v12;

        [,v12,...v13] = a11;

        Math.sinh();

        Math.abs();

        f9();

        Symbol = a10;

        try {

        } catch(e20) {

        }

        Math.tan();

        Math.floor();

    }

    return a11;

}

new Worker(f9, { type: "function" });