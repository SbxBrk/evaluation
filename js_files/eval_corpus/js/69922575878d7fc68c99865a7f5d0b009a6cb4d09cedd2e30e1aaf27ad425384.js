
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new BigInt64Array(46);
FuzzerInjectionPoint(2);
try { Int8Array.from(v7); } catch (e) {}
FuzzerInjectionPoint(3);
try { eval("sync"); } catch (e) {}
FuzzerInjectionPoint(4);