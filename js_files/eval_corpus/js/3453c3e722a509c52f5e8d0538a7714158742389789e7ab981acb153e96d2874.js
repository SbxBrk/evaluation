
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(4096);
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
const v4 = C3.name;
FuzzerInjectionPoint(5);
for (const v5 in v2) {
FuzzerInjectionPoint(6);
    const v6 = [v5,v5];
FuzzerInjectionPoint(7);
    [4096,v5,v4,v6];
FuzzerInjectionPoint(8);
    [v6];
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(11);
}