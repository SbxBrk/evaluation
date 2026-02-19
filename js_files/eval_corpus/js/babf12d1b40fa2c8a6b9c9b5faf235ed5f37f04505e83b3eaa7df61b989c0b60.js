
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

const v2 = [10,0,13,12897,-4096];

v2[129] = 268435440;

const v3 = { __proto__: v2 };

v3.push(f0);

v3.reverse();

const t6 = this.Float16Array;

const v8 = new t6(v3);

v8.toSorted();