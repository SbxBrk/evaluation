
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const v1 = [-1000000000000.0,1e-15,0.3663333027272164,-5.0];

v1.push(C0);

const v3 = { __proto__: v1 };

v3[1] = v3;

const t6 = this.Float16Array;

const v6 = new t6(v3);

v6.toSorted();