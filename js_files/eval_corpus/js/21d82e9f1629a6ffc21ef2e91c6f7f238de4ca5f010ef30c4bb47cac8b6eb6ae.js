
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(3842);

const v3 = /[^Zoa*b]/dgi;

function f4() {

    return Uint32Array;

}

const t5 = f4.toString(3842, v3, v2).constructor;

t5(v2).replaceAll(v3, f4);