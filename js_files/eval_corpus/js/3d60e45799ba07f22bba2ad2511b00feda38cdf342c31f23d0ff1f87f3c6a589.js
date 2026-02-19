
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [0.0,0.10118161257986547,2.0,-1.313307908460724e+308,-1000000000000.0,1.1620709266470802e+308,1.7976931348623157e+308,9.3861756298149,1.4495207219403472];
FuzzerInjectionPoint(2);
({}).constructor.freeze(v1);
FuzzerInjectionPoint(3);
v1["indexOf"](2, "indexOf");
FuzzerInjectionPoint(4);