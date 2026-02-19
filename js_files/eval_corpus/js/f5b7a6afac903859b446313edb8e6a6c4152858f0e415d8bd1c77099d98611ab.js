
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([0.5003669204848559,-2.2250738585072014e-308,703.1297373486093,Infinity]).toLocaleString();
FuzzerInjectionPoint(2);
const v2 = /V(a\1)(?:a?)?/ugiy;
FuzzerInjectionPoint(3);
v2.toJSON = v1;
FuzzerInjectionPoint(4);
const v5 = [v2];
FuzzerInjectionPoint(5);
Reflect.apply(JSON.stringify, JSON, v5);
FuzzerInjectionPoint(6);