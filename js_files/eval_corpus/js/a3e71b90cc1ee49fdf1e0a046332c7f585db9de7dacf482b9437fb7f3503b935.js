
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [7.041802110207925,-31.930610177371932];
FuzzerInjectionPoint(2);
let v1 = 10;
FuzzerInjectionPoint(3);
for (let i = 0; i < 10; i++) {
FuzzerInjectionPoint(4);
    v1--;
FuzzerInjectionPoint(5);
    v0.length = v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);