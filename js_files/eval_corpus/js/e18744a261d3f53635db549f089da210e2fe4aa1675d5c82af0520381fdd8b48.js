
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        /\u{12345}\u{23456}/dvi;

        /a\wa\fb\nc\rd\te\vfkj[\0]/msy;

    `;

    eval(v1);

    return v1;

}

const v8 = { type: "function" };

const v9 = new Worker(f0, v8);

v9.getMessage(v8, f0, "function");