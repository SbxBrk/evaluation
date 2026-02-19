
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-1000000000.0,-426.22926789179473,-3.0,0.39103820237192366];
FuzzerInjectionPoint(2);
const v1 = [797.5876747537432,-1.0799828320073932e+308,0.2135683627793198,-2.2250738585072014e-308,-545477.4468957477,-1000000.0,274.4540197220433,2.220446049250313e-16,4.0];
FuzzerInjectionPoint(3);
const v2 = [-4.0];
FuzzerInjectionPoint(4);
({"length":v0,} = v1);
FuzzerInjectionPoint(5);
v2.length &&= v0;
FuzzerInjectionPoint(6);
v2[2574235322] ??= v0;
FuzzerInjectionPoint(7);