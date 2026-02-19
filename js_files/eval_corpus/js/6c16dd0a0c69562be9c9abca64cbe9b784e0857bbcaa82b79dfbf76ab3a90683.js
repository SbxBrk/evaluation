
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.111842452541421e+306,19527.4775287644,2.428665878744797e+307,-971435.0569527153,-0.0,-640482.2707310898,-0.0,-4.0,1.117764844342713e+308];
FuzzerInjectionPoint(2);
const v3 = new Float64Array({ __proto__: v0 });
FuzzerInjectionPoint(3);
v3["toSorted"]();
FuzzerInjectionPoint(4);