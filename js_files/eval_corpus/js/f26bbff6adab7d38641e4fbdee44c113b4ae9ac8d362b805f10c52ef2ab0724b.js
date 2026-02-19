
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        const v5 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];

        const v6 = [54984];

        v5.concat(...v6, ...v6);

        for (let v8 = 0; v8 < 5; v8++) {

        }

    }

    return a2;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();