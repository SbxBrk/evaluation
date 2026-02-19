
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    return a1;

}

function f4(a5, a6, a7) {

    const v10 = new Int16Array(4973);

    function f11() {

        return Int16Array;

    }

    const v14 = this.WebAssembly.instantiate(v10);

    v14.then(f11, f11);

    return v14;

}

const v16 = f4(f4, f0, f4);

const v17 = f4();

const v21 = new Worker(f0, { type: "function" });

v21.getMessage(Worker, v17, v16);