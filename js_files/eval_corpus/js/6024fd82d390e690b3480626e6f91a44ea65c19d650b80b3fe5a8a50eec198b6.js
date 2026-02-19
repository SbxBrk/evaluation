
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v2 = 0; v2 < 500; v2++) {

    const v3 = -1199707794 + v2;

    const v6 = new Float64Array(1621);

    v6[1] = v6;

    Math[v3] = v2;

}