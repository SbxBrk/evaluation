
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3 = /7[\cA](?<a>(?<b>(?<c>(?<d>.).).).)+/udgi;
FuzzerInjectionPoint(2);
/iO(?<=)(?: foo )+/dgiy;
FuzzerInjectionPoint(3);
v3 &= v3;
FuzzerInjectionPoint(4);
Math.exp("003");
FuzzerInjectionPoint(5);