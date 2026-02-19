
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

const v2 = [f0,129,f0,f0];

const v3 = { __proto__: v2 };

v3.unshift(f0);

const t5 = this.Float16Array;

const v7 = new t5(v3);

v7.toSorted();