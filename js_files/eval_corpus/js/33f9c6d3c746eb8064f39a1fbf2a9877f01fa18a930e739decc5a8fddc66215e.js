
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [9007199254740992,667,9007199254740992,667];

function f4(a5, a6) {

    return a6;

}

Object.defineProperty(v3, 1000, { configurable: true, value: f4 });

const v7 = { __proto__: v3 };

v7[2] = v7;

const t7 = this.Float16Array;

const v10 = new t7(v7);

v10.toSorted();