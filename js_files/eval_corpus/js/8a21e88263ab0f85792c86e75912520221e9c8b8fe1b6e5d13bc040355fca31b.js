
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

new Uint8Array(2357);

new Int16Array();

for (let i = 0; i < 5; i++) {

    function F11(a13, a14, a15) {

        if (!new.target) { throw 'must be called with new'; }

        const v16 = this?.constructor;

        try { new v16(Uint8Array, a14, 64280n); } catch (e) {}

        this.c = Array;

        this.c = 4294967295n;

    }

    new F11(Array, F11);

    new F11();

}