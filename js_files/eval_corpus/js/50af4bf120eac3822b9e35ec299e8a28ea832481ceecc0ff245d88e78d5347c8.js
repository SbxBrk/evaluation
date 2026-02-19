
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array(Int32Array, Int32Array);

const v4 = [9007199254740992,-65536,9007199254740992,-65536];

function f5(a6, a7) {

    return v1.byteOffset;

}

Object.defineProperty(v4, Symbol.toPrimitive, { configurable: true, value: f5 });

const v11 = { __proto__: v4 };

v11[2] = v11;

const t8 = this.Float16Array;

const v14 = new t8(v11);

v14[1] = v14;

v14.toSorted();