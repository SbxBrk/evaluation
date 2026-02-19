
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Float16Array;

const v2 = new t0(this);

function F3() {

    if (!new.target) { throw 'must be called with new'; }

    Object.entries(v2);

}

new F3();