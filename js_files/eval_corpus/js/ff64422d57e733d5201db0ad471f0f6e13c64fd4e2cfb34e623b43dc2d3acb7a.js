
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
new C0();
FuzzerInjectionPoint(4);
for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(5);
    const v7 = JSON.stringify(JSON);
FuzzerInjectionPoint(6);
    JSON[1] = v7;
FuzzerInjectionPoint(7);
    JSON.parse(v7);
FuzzerInjectionPoint(8);
}