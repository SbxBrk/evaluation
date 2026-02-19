
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
const v2 = v0.__proto__;
FuzzerInjectionPoint(3);
v2[0] = -9.669007513562892e+307;
FuzzerInjectionPoint(4);
const v4 = Array(v2);
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    Worker();
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f8(a9) {
FuzzerInjectionPoint(10);
    try { a9.includes(a9, f5, f8, v0, a9); } catch (e) {}
FuzzerInjectionPoint(11);
    return -9.669007513562892e+307;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(v4, 1, { enumerable: true, get: f5, set: f8 });
FuzzerInjectionPoint(14);
v4[1] = v4;
FuzzerInjectionPoint(15);