
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
let v1 = 0;
FuzzerInjectionPoint(4);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(5);
    const v4 = new Proxy(C0, {});
FuzzerInjectionPoint(6);
    v4.propertyIsEnumerable(v1);
FuzzerInjectionPoint(7);
    v1++;
FuzzerInjectionPoint(8);
}