
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function F4() {

        if (!new.target) { throw 'must be called with new'; }

        for (let v8 = 0; v8 < 5; v8++) {

            function F9(a11) {

                if (!new.target) { throw 'must be called with new'; }

            }

            Uint8ClampedArray.from(v8);

            const v14 = new Uint8ClampedArray(4096);

            new Float32Array(F9, ...v14, 4096);

        }

    }

    new F4();

}

const v20 = new Worker(f0, { type: "function" });

v20.getMessage();