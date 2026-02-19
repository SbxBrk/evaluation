
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1.4642057412211455e+308,1.39955186651874e+308,-9.82497943131305,-2.519876908570393];
FuzzerInjectionPoint(2);
v1.length &&= 4294967295;
FuzzerInjectionPoint(3);
try { v1.push(4294967296); } catch (e) {}
FuzzerInjectionPoint(4);