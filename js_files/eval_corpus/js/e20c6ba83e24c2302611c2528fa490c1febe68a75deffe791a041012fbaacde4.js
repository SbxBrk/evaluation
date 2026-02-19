
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1,-3,714645747,2,-1954547573,-721127114];
FuzzerInjectionPoint(2);
const v2 = [1000.0,-5.0,-1.0,0.8844000676993781,1000000000.0];
FuzzerInjectionPoint(3);
v2.push(v1);
FuzzerInjectionPoint(4);
v1.__proto__ = BigUint64Array;
FuzzerInjectionPoint(5);
JSON.stringify(v2);
FuzzerInjectionPoint(6);