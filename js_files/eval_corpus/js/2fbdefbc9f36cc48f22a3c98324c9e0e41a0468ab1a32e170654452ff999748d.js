
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-7.079658797381108e+307,-411072.92969109665,1.6880648296298849e+308,6.305711554081372e+307,2.8249759734703694,Infinity,-2.0,1e-15,5.0,4.0];
FuzzerInjectionPoint(2);
v1[53] = "source";
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return f2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f3(a4) {
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v1, 256, { configurable: true, get: f2, set: f3 });
FuzzerInjectionPoint(10);
for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(11);
    delete v1[v5];
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);