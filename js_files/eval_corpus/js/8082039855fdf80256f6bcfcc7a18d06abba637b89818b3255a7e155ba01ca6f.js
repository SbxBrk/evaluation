
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4674.864397188532,1.0,0.4817589016017342,0.9617045110410584,-2.0,-2.8805078888210645,60883.56181785604,Infinity,-1000.0];
FuzzerInjectionPoint(2);
v1[0] = v1;
FuzzerInjectionPoint(3);
const v5 = constructor().Intl.Collator;
FuzzerInjectionPoint(4);
try { v5.apply(61188, v1); } catch (e) {}
FuzzerInjectionPoint(5);