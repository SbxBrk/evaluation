
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        /wP\u{12345}\u{23456}/vsgi;

        /xyz{1,}^xxx$/vgy;

    `;

    return /(^xxx$[4zeU\p{General_Category=Decimal_Number}*])/mugi.exec(v4);

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();