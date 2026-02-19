
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(WeakSet, {});
FuzzerInjectionPoint(2);
const v4 = [449.5631501106536,0.3627753962059366,1.7976931348623157e+308,Infinity,-5.0,1.28193087278821e+308,-1.3464067296401868e+308,-5.0,-576806.2511913211,1.7976931348623157e+308];
FuzzerInjectionPoint(3);
v4.__proto__ = v3;
FuzzerInjectionPoint(4);
new Float32Array(v4);
FuzzerInjectionPoint(5);