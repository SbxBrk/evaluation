
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5, a6, a7) {

        const v9 = Array.fromAsync(a5, Array, a6);

        v9.constructor = f4;

        v9.finally();

        return a5;

    }

    function f11(a12) {

        a12(a12, a12);

        return a3;

    }

    Object.defineProperty(f4, Symbol.species, { value: f11 });

    f4.call(f0, f11, a2, Symbol, a2);

    return f0;

}

const v20 = new Worker(f0, { type: "function" });

v20.getMessage();