
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /wP\u{12345}\u{23456}/vsgi;

    `;

    const v6 = /Ra\W/my;

    v6.exec();

    v6.test(v4);

    return a3;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage(f0, v12, v12);