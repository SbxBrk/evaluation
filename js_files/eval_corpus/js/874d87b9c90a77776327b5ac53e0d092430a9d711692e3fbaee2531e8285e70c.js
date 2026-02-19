
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C2 extends f1 {

    10000;

}
FuzzerInjectionPoint(8);
new C2();
FuzzerInjectionPoint(9);
const v4 = `
FuzzerInjectionPoint(10);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(11);
`;
FuzzerInjectionPoint(12);
Object.defineProperty(JSON, "toJSON", { configurable: true, enumerable: true, value: v0 });
FuzzerInjectionPoint(13);
JSON.stringify(JSON, JSON, v4);