
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Uint8ClampedArray.from(9);

function f4() {

    return v2;

}

("dotAll").replace(/[a-zA-Z0-9]/ug, f4);