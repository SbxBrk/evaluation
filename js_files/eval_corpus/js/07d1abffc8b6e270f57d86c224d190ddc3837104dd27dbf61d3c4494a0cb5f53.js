
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    for (let v2 = 0; v2 < 625; v2++) {

        const t2 = this.setTimeout;

        t2(Float64Array);

    }

    return Float64Array;

}

const v9 = new Worker(f1, { type: "function" });

v9.getMessage(v9, v9, v9, v9);