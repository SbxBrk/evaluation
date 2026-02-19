
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [5.0,-1e-15,-297.3708276272198,4.0,0.5256854238630876,-1000000000000.0,NaN,-1.7976931348623157e+308];

const v2 = { __proto__: v1 };

const t2 = this.Float16Array;

const v5 = new t2(v2);

v5.lastIndexOf(1681500691);