
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-9223372036854775808,80495030,65535,268435456,268435439];
FuzzerInjectionPoint(2);
const v4 = new Float32Array(34511);
FuzzerInjectionPoint(3);
v4.includes(v2);
FuzzerInjectionPoint(4);
class C7 extends (536870889).constructor {

}
FuzzerInjectionPoint(6);
const v8 = C7.prototype;
FuzzerInjectionPoint(7);
try { v8.toPrecision(); } catch (e) {}