
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("-2020797163").length;
FuzzerInjectionPoint(2);
const v3 = new Date("-2020797163");
FuzzerInjectionPoint(3);
const v4 = v3.setHours;
FuzzerInjectionPoint(4);
try { v4.apply(v1); } catch (e) {}
FuzzerInjectionPoint(5);