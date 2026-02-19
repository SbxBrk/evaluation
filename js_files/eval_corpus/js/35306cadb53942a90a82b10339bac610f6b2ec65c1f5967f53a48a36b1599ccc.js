
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        v4.replace(/O\u{12345}(?<a>.)?/msgi);

    `;

    const v7 = /abc?/musg;

    const v8 = v7.__proto__;

    v8.f = v8;

    eval(v4);

    return v7;

}

const v13 = { type: "function" };

const v14 = new Worker(f0, v13);

v14.getMessage(f0, v13, v14, v13, v14);