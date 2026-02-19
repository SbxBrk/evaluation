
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

    const v9 = /abc?/musg.__proto__;

    v9.c = v9;

    Float32Array[Symbol.toPrimitive] = f4;

    const v11 = /(\2)(\1)+/ug;

    ("function").anchor(Float32Array).replace(v11);

    return Float32Array;

}

const v18 = new Worker(f0, { type: "function" });

v18.getMessage(v18);