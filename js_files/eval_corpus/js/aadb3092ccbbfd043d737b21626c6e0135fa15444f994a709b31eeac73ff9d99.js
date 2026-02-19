
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [10,-17193,-8,-17193,[-646.7082797991457,-4.0,433.51407047802536,0.15591330523169455,-2.220446049250313e-16,2.0,-5.0,1.0,-1.409974341980955e+308,7.562431617322716]];
FuzzerInjectionPoint(2);
v4.shift();
FuzzerInjectionPoint(3);
const v6 = {};
FuzzerInjectionPoint(4);
for (let i9 = 0, i10 = 10; i10; i10--) {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v6.constructor.entries(v4);
FuzzerInjectionPoint(7);