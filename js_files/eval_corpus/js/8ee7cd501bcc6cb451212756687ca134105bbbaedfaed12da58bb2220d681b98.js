
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
const v4 = Array(4096);
FuzzerInjectionPoint(6);
v4[2696] = C1;
FuzzerInjectionPoint(7);
const v5 = `
FuzzerInjectionPoint(8);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
JSON.stringify({ type: v5, b: v4 });