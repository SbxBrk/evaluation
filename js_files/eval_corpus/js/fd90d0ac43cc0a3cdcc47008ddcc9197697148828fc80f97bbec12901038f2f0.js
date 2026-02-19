
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Fd1foo(?!bar)baz?/vg;
FuzzerInjectionPoint(2);
v0.b = v0;
FuzzerInjectionPoint(3);
const v3 = ({}).__defineGetter__.name;
FuzzerInjectionPoint(4);
v3.replace(v0, v3);
FuzzerInjectionPoint(5);