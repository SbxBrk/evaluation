
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.37844536335414025,-7.414462497576187,0.8840432361158824,0.8120624637419324,-2.0,-Infinity,1000000000.0,3.845223976506226,303997.00757863047,1.0244844011658122e+308];
FuzzerInjectionPoint(2);
const v2 = Array(Array);
FuzzerInjectionPoint(3);
v2[81] = v0;
FuzzerInjectionPoint(4);
const v4 = ({ __proto__: v2 }).toLocaleString(Array, v0, v0);
FuzzerInjectionPoint(5);
v4.toLowerCase(v4, v4, v0, v2).localeCompare(v4);
FuzzerInjectionPoint(6);