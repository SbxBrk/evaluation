
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ([[1000000.0,2.0,900107.3228493831,-1.057097188362607e+308,-9.841172830111343e+307,491473.2719760095,505.0069199590423],[0.5003669204848559,-2.2250738585072014e-308,703.1297373486093,Infinity]]).toLocaleString();
FuzzerInjectionPoint(2);
const v5 = Float32Array.constructor;
FuzzerInjectionPoint(3);
try { v5(v3); } catch (e) {}
FuzzerInjectionPoint(4);