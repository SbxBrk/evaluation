
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9,-536870912,-848168814,-328849524];
FuzzerInjectionPoint(2);
class C1 {

    256 = v0;

}
FuzzerInjectionPoint(5);
const v2 = new C1();
FuzzerInjectionPoint(6);
const v3 = `
FuzzerInjectionPoint(7);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
`;
FuzzerInjectionPoint(9);
JSON.toJSON = v2;
FuzzerInjectionPoint(10);
JSON.stringify(JSON, JSON, v3);