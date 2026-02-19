
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    const v3 = v0.__proto__;
FuzzerInjectionPoint(4);
    v3.fill();
FuzzerInjectionPoint(5);
    v3[0] = -9.669007513562892e+307;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);