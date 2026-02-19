
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    function f4() {

        const v5 = `

            /\u{12345}\u{23456}/dvi;

        `;

        return v5;

    }

    Float32Array[Symbol.toPrimitive] = f4;

    const v9 = /(?<=a)/ms;

    ("function").anchor(Float32Array).replace(v9);

    return Symbol;

}

const v16 = new Worker(f0, { type: "function" });

v16.getMessage();