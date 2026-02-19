
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

function f1(a2, a3, a4) {

    let v5 = this;

    function f6(a7) {

        ({"d":a7,"g":a7,"length":v5,...v5} = v0);

        class C8 {

        }

        function f9(a10, a11) {

            const v12 = { b: C8 };

        }

    }

    v5.onmessage = f6;

}

new Worker(f1, { type: "function" });