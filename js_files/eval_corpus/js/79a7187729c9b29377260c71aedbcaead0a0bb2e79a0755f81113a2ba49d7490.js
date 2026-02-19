
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [1.4642057412211455e+308,1.39955186651874e+308,-9.82497943131305,-2.519876908570393];
FuzzerInjectionPoint(2);
Object.defineProperty(v2, 4294967295, { configurable: true, value: Int32Array });
FuzzerInjectionPoint(3);
v2.length &&= 4294967295;
FuzzerInjectionPoint(4);
try { v2.push(4294967296); } catch (e) {}
FuzzerInjectionPoint(5);