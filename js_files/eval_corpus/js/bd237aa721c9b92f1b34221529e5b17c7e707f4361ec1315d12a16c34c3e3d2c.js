
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[^Zoa*b]/dgi;

const v2 = ("major").search(v0);

function f3() {

    return "major";

}

const t5 = f3.toString(v0).constructor;

t5(v2).replaceAll(v0, f3);