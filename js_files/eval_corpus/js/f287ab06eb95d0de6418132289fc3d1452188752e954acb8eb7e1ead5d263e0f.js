
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1000000000.0,-723239.5043403825,-5.0,2.220446049250313e-16];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return 952457.8392843807;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
const v7 = new Uint16Array(4096);
FuzzerInjectionPoint(7);
const v8 = v7.join(v1);
FuzzerInjectionPoint(8);
try { v8.match(v8); } catch (e) {}
FuzzerInjectionPoint(9);