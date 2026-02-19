
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.05485563515858927,1e-15,1000000000000.0,-1.2311276752048766e+308,649.0501189488493,1.2430422933516897e+308,-2.2250738585072014e-308,0.6432422593122751,-2.0];
FuzzerInjectionPoint(2);
const v3 = new Float32Array(3354);
FuzzerInjectionPoint(3);
v3[2056] = v3;
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return v3.sort();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4().set(v0);
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);