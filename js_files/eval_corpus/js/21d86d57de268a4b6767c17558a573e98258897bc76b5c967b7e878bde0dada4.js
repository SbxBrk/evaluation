
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /((?<a>(?<b>(?<c>(?<d>.).).).))/vsiy;
FuzzerInjectionPoint(2);
v1.exec();
FuzzerInjectionPoint(3);
("2").replace(v1, constructor);
FuzzerInjectionPoint(4);