
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

function f2(a3, a4) {

    for (const v5 in C1) {

        a4[8] = v5;

    }

    !6 ?? "toString";

    return a4;

}

new Worker(f2, { type: "function" });