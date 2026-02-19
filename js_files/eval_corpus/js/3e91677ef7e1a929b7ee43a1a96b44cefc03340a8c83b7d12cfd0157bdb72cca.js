
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 of "execution") {

    gc({ execution: "async", type: "minor" });

}

const t3 = d8.test.FastCAPI;

const v10 = new t3();

v10.supports_fp_params;