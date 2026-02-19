
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
const v1 = v0 / v0;
FuzzerInjectionPoint(3);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
    const v4 = v0.__proto__;
FuzzerInjectionPoint(5);
    v4.includes(v1);
FuzzerInjectionPoint(6);
    v4[0] = -9.669007513562892e+307;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);