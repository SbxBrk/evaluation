
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        /\u{12345}\u{23456}/dvi;

    `;

    return v1;

}

("function").replace(/[a-zA-Z0-9]/ug, f0);