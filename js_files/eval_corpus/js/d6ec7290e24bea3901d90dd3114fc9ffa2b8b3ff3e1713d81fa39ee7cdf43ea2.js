
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308,1000000.0,Infinity,-491969.8627560296,-1.4101150783383191e+308,0.5342291386137048];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    const v2 = [-256,255,1163404567,-9223372036854775808,-1436162129,376180540,-8];
FuzzerInjectionPoint(7);
    v2[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(8);
    const v7 = [v0];
FuzzerInjectionPoint(9);
    Reflect.apply(("-1240172533").normalize, v2, v7);
FuzzerInjectionPoint(10);
} catch(e10) {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);