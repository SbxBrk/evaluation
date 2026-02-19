
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = `
FuzzerInjectionPoint(2);
    const v7 = {
FuzzerInjectionPoint(3);
        valueOf(a4, a5) {
FuzzerInjectionPoint(4);
            return /\ud808\udf45*/musiy;
FuzzerInjectionPoint(5);
        },
FuzzerInjectionPoint(6);
    };
FuzzerInjectionPoint(7);
`;
FuzzerInjectionPoint(8);
const v8 = new Float32Array(49);
FuzzerInjectionPoint(9);
class C9 {

}
FuzzerInjectionPoint(11);
Object.defineProperty(C9, "importedStringConstants", { configurable: true, value: v2 });
FuzzerInjectionPoint(12);
this.WebAssembly.validate(v8, C9);