
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    function f5() {

        const v6 = `

            /\u{12345}\u{23456}/dvi;

        `;

        return v6;

    }

    Float32Array[Symbol.toPrimitive] = f5;

    const v9 = /(\2)(\1)+/mdsgiy;

    ("function").anchor(Float32Array).replace(v9);

    return a3;

}

const v16 = new Worker(f1, { type: "function" });

v16.getMessage();