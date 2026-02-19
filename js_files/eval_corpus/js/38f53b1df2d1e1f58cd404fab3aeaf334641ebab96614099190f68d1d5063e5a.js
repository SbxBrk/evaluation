
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /a\b!*/mdvgi.exec();
FuzzerInjectionPoint(2);
const v3 = ("undefined").toUpperCase;
FuzzerInjectionPoint(3);
try { v3.call(v1); } catch (e) {}
FuzzerInjectionPoint(4);