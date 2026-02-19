
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

const v2 = [f0,129,f0,f0];

v2.reverse();

const v4 = { __proto__: v2 };

v4.unshift(f0);

const t6 = this.Float16Array;

const v8 = new t6(v4);

v8.toSorted();