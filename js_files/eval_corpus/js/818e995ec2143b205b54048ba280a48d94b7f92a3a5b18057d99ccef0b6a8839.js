
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        new Int8Array(178088607);

        let v8 = new WebAssembly.Tag({parameters: ["f64", "i64"]});

        return v8;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0).getMessage();