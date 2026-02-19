
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-4.128891060620081e+307,0.0,0.3070916009376544,5.0,-3.2651724036569434e+307,1000000000000.0,-1000000000000.0];
FuzzerInjectionPoint(2);
({}).constructor.seal(v1);
FuzzerInjectionPoint(3);
const t1 = v1.__proto__;
FuzzerInjectionPoint(4);
t1[59] = "wed";
FuzzerInjectionPoint(5);
const v6 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(6);
v6[59] = v6;
FuzzerInjectionPoint(7);
Object.defineProperty(v6, 82, { writable: true, enumerable: true, value: v6 });
FuzzerInjectionPoint(8);
v6.concat();
FuzzerInjectionPoint(9);