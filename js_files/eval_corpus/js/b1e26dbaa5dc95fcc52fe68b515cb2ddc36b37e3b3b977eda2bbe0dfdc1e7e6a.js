
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v8 = {

        get f() {

            let v7;

            try { v7 = JSON.stringify(this); } catch (e) {}

            return v7;

        },

    };

    return { ...v8 };

}

new Worker(f1, { type: "function" });

new Worker(f1, { type: "function" });