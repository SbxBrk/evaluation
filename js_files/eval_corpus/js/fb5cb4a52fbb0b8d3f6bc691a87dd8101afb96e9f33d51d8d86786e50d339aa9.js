
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = `

    function f4(a5, a6, a7) {

        new Int8Array(178088607);

        const v11 = new ArrayBuffer();

        const v13 = new DataView(v11);

        v13.getInt32();

    }

    new Worker(f4, { type: "function" });

`;

eval(v3).getMessage();