
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-4.0,-0.0,3.0,-5.210009352344477e+307,0.0,1000.0,-1.3386972282184644,0.4750534737054264,-447.9870571419924];

const v1 = { __proto__: v0 };

const t2 = this.Float16Array;

const v4 = new t2(v1);

v4.toSorted();