
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = [-7.079658797381108e+307,-411072.92969109665,1.6880648296298849e+308,6.305711554081372e+307,2.8249759734703694,Infinity,-2.0,1e-15,5.0,4.0];
FuzzerInjectionPoint(4);
    v3[53] = "source";
FuzzerInjectionPoint(5);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
        delete v3[v4];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(10);
4096 % v0;
FuzzerInjectionPoint(11);