
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /V(a\1)(?:a?)?/ugiy;
FuzzerInjectionPoint(2);
const v1 = `
FuzzerInjectionPoint(3);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
class C3 {

}
FuzzerInjectionPoint(7);
try { JSON.rawJSON(C3); } catch (e) {}
FuzzerInjectionPoint(8);
const v7 = [v0];
FuzzerInjectionPoint(9);
v7[1] = v7;
FuzzerInjectionPoint(10);
const v8 = JSON.stringify;
FuzzerInjectionPoint(11);
v8(JSON, v8);
FuzzerInjectionPoint(12);
Reflect.apply(v8, JSON, v7).localeCompare(v1);