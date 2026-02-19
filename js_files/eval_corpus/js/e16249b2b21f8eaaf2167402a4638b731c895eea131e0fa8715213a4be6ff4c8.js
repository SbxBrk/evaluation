
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /wP\u{12345}\u{23456}/vsgi;

    `;

    const v6 = /(?:a{5,1000000}){3,1000000}\P{gc=Decimal_Number}[^u*]*/mudsiy;

    v6.exec(v4);

    return v6;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage();