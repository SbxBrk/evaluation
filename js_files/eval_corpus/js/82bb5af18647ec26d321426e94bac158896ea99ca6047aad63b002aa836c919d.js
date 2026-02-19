
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /((?<a>(?<b>(?<c>(?<d>.).).).))/vsiy;
FuzzerInjectionPoint(2);
("getPrototypeOf").replace(v1);
FuzzerInjectionPoint(3);
("d").replace(v1, /xyz{1,}^xxx$/vgy);
FuzzerInjectionPoint(4);