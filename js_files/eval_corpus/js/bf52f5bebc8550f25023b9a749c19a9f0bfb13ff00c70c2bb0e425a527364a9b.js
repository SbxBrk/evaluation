
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    const v7 = new Uint16Array({ maxByteLength: a3 });

    const v8 = new Uint8ClampedArray();

    v7.set(v8);

    for (let v10 = 0; v10 < 5; v10++) {

        gc({});

        function f14(a15, a16) {

            const v17 = { ...a4 };

            return Uint8ClampedArray;

        }

    }

    return f1;

}

const v21 = new Worker(f1, { type: "function" });

v21.getMessage();