
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([-865879.4747004735]).fill;
FuzzerInjectionPoint(2);
try { v2(); } catch (e) {}
FuzzerInjectionPoint(3);
const v4 = v2.call(4294967296);
FuzzerInjectionPoint(4);
try { v4.toFixed(v4); } catch (e) {}
FuzzerInjectionPoint(5);