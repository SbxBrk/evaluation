
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v7 = constructor(constructor, a2, f0).Realm;

    v7.shared = -13;

    return v7;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage();