
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v3 = new C1();
FuzzerInjectionPoint(5);
v3.c = -15362;
FuzzerInjectionPoint(6);
const v4 = [v2,v3];
FuzzerInjectionPoint(7);
const v5 = `
FuzzerInjectionPoint(8);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
JSON.parse(JSON.stringify({ d: v4, type: v5 }));