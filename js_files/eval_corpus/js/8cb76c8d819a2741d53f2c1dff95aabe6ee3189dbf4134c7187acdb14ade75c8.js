
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [498.9020293468973,-1.7976931348623157e+308,0.5347159590530026,1e-15,0.018455117307716873,NaN,-6.783016673333892e+307,-5.0,0.802442868875675];

v0[111] = [0.7388423502777589,-3.0,-870362.3054474603,1.3086396190222072,1.2570724454175769e+308,-273.1127342825364];

const v3 = { __proto__: v0 };

v3.push(9007199254740990);

const t3 = this.Float16Array;

const v7 = new t3(v3);

v7.toSorted();