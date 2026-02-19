
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f5() {

        for (let v6 = 0; v6 < 5; v6++) {

            function F7(a9) {

                if (!new.target) { throw 'must be called with new'; }

            }

            const v11 = new Uint8ClampedArray(v6, v6, a2);

            new Float32Array(F7, ...v11);

        }

        const v13 = [Float32Array,Float32Array,Float32Array];

        for (let v14 = 0; v14 < 5; v14++) {

            v13[v14];

        }

        return f5;

    }

    f5();

    f5();

    return Float32Array;

}

const v21 = new Worker(f0, { type: "function" });

v21.getMessage();