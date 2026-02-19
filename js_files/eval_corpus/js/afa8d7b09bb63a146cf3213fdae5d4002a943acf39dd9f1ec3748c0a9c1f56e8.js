
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;

function f2(a3) {

    function f5(a6) {

        ({"e":v0,"f":a6,} = a6);

        let v7;

        try { v7 = Symbol.keyFor(v0); } catch (e) {}

        f5();

        Symbol = this;

        return v7;

    }

    return this;

}

new Worker(f2, { type: "function" });