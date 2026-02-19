
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    for (let v5 = 0; v5 < 5; v5++) {

        [f1];

        const v8 = Map.constructor;

        function f9() {

        }

        function F10() {

            if (!new.target) { throw 'must be called with new'; }

        }

        try { F10(256, 256, 256, 256, ...v5); } catch (e) {}

        v8();

        Math.min(v5, v5);

    }

    return f1;

}

const v19 = new Worker(f1, { type: "function" });

v19.getMessage(256);