
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();

const v2 = [5.0,-1e-15,-297.3708276272198,4.0,0.5256854238630876,-1000000000000.0,NaN,-1.7976931348623157e+308];

const v3 = { __proto__: v2 };

const t3 = this.Float16Array;

const v6 = new t3(v3);

v6.fill(v1);