
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {

    class C8 {

        constructor(a10) {

        }

    }

    let v13 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

    const v15 = new Uint32Array(3127);

    function f17() {

        return v15;

    }

    function f18(a19, a20, a21, a22) {

        const v23 = {};

    }

    const t13 = /MjL/mdvi;

    t13[4] = /[x]*/mudsg;

    [f18,f17,...BigInt64Array] = f17();

    new C8();

}

const v32 = new Worker(f4, { type: "function" });

v32.getMessage();