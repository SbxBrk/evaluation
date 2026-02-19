
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [512,65536,-14,-4096,-3,-128,-31933,1,-22255];

const v1 = v0 - v0;

const v2 = [5.0,-1e-15,-297.3708276272198,4.0,0.5256854238630876,-1000000000000.0,NaN,-1.7976931348623157e+308];

const v3 = { __proto__: v2 };

const t4 = this.Float16Array;

const v6 = new t4(v3);

v6.lastIndexOf(v1);