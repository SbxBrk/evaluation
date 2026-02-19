
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    this.g = 2147483649;

}

const v3 = new F0();

const v4 = new F0();

function F5(a7, a8, a9) {

    if (!new.target) { throw 'must be called with new'; }

    this.a = v4;

    this.c = v3;

}

const v10 = new F5();

v4.g &&= 4096;

function f12() {

    function f13(a14, a15, a16) {

        return a15;

    }

    const v19 = [v10];

    new Worker(f13, { arguments: v19, type: "function" });

    return f12;

}

f12();

f12();