
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.getExtrasBindingObject();
FuzzerInjectionPoint(2);
v1.isTraceCategoryEnabled(v1, d8);
FuzzerInjectionPoint(3);