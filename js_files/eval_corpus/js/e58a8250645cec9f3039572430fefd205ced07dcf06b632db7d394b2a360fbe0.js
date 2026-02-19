
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /wP\u{12345}\u{23456}/vsgi;

    `;

    return /(?<a>.)\k<a>/mdsgi.exec(v4);

}

const v10 = { type: "function" };

const v11 = new Worker(f0, v10);

v11.getMessage(v11, f0, v10, v11, Worker);