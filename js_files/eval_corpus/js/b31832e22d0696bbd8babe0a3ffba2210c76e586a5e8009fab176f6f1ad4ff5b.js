
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
v0.fill();
FuzzerInjectionPoint(3);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
    delete v0[v2];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = new Float32Array();
FuzzerInjectionPoint(7);
Object.defineProperty(v6, "toJSON", { writable: true, configurable: true, enumerable: true, value: v0 });
FuzzerInjectionPoint(8);
const v7 = `
FuzzerInjectionPoint(9);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
`;
FuzzerInjectionPoint(11);
JSON.stringify(v6, 2, v7);
FuzzerInjectionPoint(12);