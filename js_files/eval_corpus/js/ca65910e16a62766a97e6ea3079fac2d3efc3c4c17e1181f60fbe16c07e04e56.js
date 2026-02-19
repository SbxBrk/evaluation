
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    delete v0[v1];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = new Float32Array(2, 2, 2);
FuzzerInjectionPoint(6);
Object.defineProperty(v5, "toJSON", { writable: true, configurable: true, enumerable: true, value: v0 });
FuzzerInjectionPoint(7);
const v6 = `
FuzzerInjectionPoint(8);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
`;
FuzzerInjectionPoint(10);
JSON.stringify(v5, 2, v6);
FuzzerInjectionPoint(11);