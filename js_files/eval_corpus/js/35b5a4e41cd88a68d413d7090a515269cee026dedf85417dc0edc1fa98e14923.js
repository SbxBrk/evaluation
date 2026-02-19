
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [15572,-9007199254740992,2147483647,-65535,1073741824,-2224,60369,-31376,2,-907590985];
FuzzerInjectionPoint(2);
const v1 = [-737799874,-4,-3,-39580,-5,-2,37425,4294967295,-2147483649,9];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    ({"length":v0,...v0} = v1);
FuzzerInjectionPoint(5);
    return v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v1, -8, { configurable: true, enumerable: true, get: f3, set: f3 });
FuzzerInjectionPoint(8);
try {
FuzzerInjectionPoint(9);
    f3();
FuzzerInjectionPoint(10);
} catch(e5) {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);