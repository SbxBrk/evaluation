
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Float16Array;

const v2 = new t0(this);

class C4 extends Set {

}

const v5 = new C4();

v5.add(v2);

const v7 = { [-2]: v5 };

const v9 = d8.serializer;

const t8 = v9.serialize;

v9.deserialize(t8(v7));