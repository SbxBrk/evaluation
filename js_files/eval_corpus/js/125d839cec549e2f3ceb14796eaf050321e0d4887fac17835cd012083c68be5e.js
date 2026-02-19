
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { ("o").valueOf(); } catch (e) {}
FuzzerInjectionPoint(2);
const v4 = [2.0,1000000000.0];
FuzzerInjectionPoint(3);
try { v4.splice(51610, -4294967295); } catch (e) {}
FuzzerInjectionPoint(4);
[5.0,2.2250738585072014e-308,-8.004239389531397,5.100241206394007e+307,1000000.0,9.57312800371476];
FuzzerInjectionPoint(5);
[-361084.18849812995,-1000000000.0];
FuzzerInjectionPoint(6);
0.42892952703424425 >> 0.42892952703424425;
FuzzerInjectionPoint(7);
const v10 = [1.0253636972466122e+308,1.5054746893737067e+307,-1.1287301882879074e+308,0.7812883357238073,0.3053070258538919,-0.0];
FuzzerInjectionPoint(8);
let v11;
FuzzerInjectionPoint(9);
try { v11 = v10(); } catch (e) {}
FuzzerInjectionPoint(10);
v11 ?? v11;
FuzzerInjectionPoint(11);
const v14 = 4294967296 * 4294967296;
FuzzerInjectionPoint(12);
v14 == v14;
FuzzerInjectionPoint(13);