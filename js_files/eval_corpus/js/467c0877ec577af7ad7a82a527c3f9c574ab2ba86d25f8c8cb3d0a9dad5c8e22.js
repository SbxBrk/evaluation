
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /Bq/vsiy;

function f2(a3, a4) {

    function f6(a7) {

        Object.defineProperty(Date, a7, { writable: true, get: Date });

        return f6;

    }

    this.onmessage = f6;

    a3?.[9];

    return f2;

}

const v11 = [v1];

new Worker(f2, { arguments: v11, type: "function" });