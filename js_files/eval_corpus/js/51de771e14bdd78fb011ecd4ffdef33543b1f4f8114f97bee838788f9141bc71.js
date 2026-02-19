
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v7 = new Uint16Array({ maxByteLength: 2018 });

    const v9 = new Uint8ClampedArray();

    v7.set(v9);

    for (let v11 = 0; v11 < 10; v11++) {

        gc({});

        const v16 = new Int32Array();

        function f17(a18, a19) {

            const v20 = { ...v16 };

        }

    }

    return f0;

}

const v24 = new Worker(f0, { type: "function" });

v24.getMessage();