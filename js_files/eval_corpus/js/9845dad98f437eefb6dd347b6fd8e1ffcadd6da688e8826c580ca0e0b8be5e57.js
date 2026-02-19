
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = {};

    v1.c = v1;

    for (const v2 in v1) {

        const v3 = [v2,v2];

        const t5 = d8.test.FastCAPI;

        const v8 = new t5();

        try { v8.sum_uint64_as_number(d8, v8); } catch (e) {}

        v3[23588] = -163530867;

        let [...v11] = v3;

    }

    return v1;

}

f0.prototype.constructor();