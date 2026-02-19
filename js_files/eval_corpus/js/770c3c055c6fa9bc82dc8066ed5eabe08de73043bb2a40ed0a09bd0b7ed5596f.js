
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v8 = new Worker(Uint8Array, { type: "function" });

    function f9() {

        let v10;

        try { v10 = v8.postMessage(a3, f0, f9, f0, "function"); } catch (e) {}

        return v10;

    }

    f9();

    const v12 = { __proto__: v8 };

    %OptimizeMaglevOnNextCall(f9);

    f9();

    return f0;

}

f0();

f0();