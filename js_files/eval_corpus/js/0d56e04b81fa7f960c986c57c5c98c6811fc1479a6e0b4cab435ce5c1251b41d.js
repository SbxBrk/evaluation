
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /PXg\1\2(a(?:\1(b\1\2))\2)\1kA(\1a)+/mudsgi;
FuzzerInjectionPoint(2);
const v4 = new Proxy(v0, { get: gc });
FuzzerInjectionPoint(3);
v4.constructor;
FuzzerInjectionPoint(4);