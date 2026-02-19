
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = /a$[\cz]7/mdgy;

    ("m").replaceAll(v4);

    return v4;

}

const v10 = new Worker(f0, { type: "function" });

v10.getMessage();