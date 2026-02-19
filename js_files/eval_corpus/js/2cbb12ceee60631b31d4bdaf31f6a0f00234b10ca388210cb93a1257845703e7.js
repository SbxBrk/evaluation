
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    const t1 = "valueOf";

    t1[1486] ^= 11;

}

new Worker(f2, { type: "function" });

class C10 {

    constructor(a12, a13) {

        const v15 = new Date();

        return v15;

    }

}

new C10();

for (let v17 = 0; v17 < 5; v17++) {

    gc({});

}