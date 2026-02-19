
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [8,1500862685,1819377468,-59960,4294967297,471137236,6048,-1325868210,7];
FuzzerInjectionPoint(2);
const v3 = Array(122);
FuzzerInjectionPoint(3);
const v4 = { __proto__: v3 };
FuzzerInjectionPoint(4);
v4[121] = v0;
FuzzerInjectionPoint(5);
v4.pop();
FuzzerInjectionPoint(6);