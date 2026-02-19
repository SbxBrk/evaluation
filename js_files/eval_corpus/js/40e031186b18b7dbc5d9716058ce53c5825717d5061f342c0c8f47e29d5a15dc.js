
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.37844536335414025,-7.414462497576187,0.8840432361158824,0.8120624637419324,-2.0,-Infinity,1000000000.0,3.845223976506226,303997.00757863047,1.0244844011658122e+308];
FuzzerInjectionPoint(2);
const v3 = Array(Array);
FuzzerInjectionPoint(3);
v3[81] = v0;
FuzzerInjectionPoint(4);
v3[82] = "JE";
FuzzerInjectionPoint(5);
const v4 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
v4.push(v3);
FuzzerInjectionPoint(7);
const v7 = ({ __proto__: v3, ...v4 }).toLocaleString();
FuzzerInjectionPoint(8);
v7.toLowerCase().localeCompare(v7);
FuzzerInjectionPoint(9);