
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    function f6() {

        return f2;

    }

    const v7 = `

        /\u{12345}\u{23456}/dvi;

    `;

    eval();

    [Uint32Array,f6,...BigInt64Array] = f6;

    return eval;

}

new Worker(f2, { type: "function" });