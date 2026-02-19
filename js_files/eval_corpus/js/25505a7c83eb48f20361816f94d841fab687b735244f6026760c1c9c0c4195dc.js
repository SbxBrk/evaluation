
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    this.b = -9223372036854775808;

}

const v3 = new F0();

function F4(a6) {

    if (!new.target) { throw 'must be called with new'; }

    this.b = a6;

}

const v7 = new F4(v3);

function f8(a9, a10, a11) {

    function f13(a14) {

        [[a9]];

        return a9;

    }

    this.onmessage = f13;

    return v7;

}

const v19 = [v7];

new Worker(f8, { arguments: v19, type: "function" });