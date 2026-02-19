
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2() {

    if (!new.target) { throw 'must be called with new'; }

    this.g = -256;

}

const v5 = new F2();

function f6(a7) {

    function f9(a10) {

        a10(a10, undefined, ...F2, ...5);

        return 5;

    }

    this.onmessage = f9;

    return undefined;

}

const v14 = [v5];

new Worker(f6, { arguments: v14, type: "function" });