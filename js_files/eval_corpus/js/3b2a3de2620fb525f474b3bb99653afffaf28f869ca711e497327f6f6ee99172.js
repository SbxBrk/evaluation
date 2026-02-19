
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = `
FuzzerInjectionPoint(2);
    const v8 = {
FuzzerInjectionPoint(3);
        valueOf(a4, a5) {
FuzzerInjectionPoint(4);
            /\ud808\udf45*/musiy;
FuzzerInjectionPoint(5);
            return /[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf]*/mudsgi;
FuzzerInjectionPoint(6);
        },
FuzzerInjectionPoint(7);
    };
FuzzerInjectionPoint(8);
`;
FuzzerInjectionPoint(9);
const v9 = new Float32Array(49);
FuzzerInjectionPoint(10);
class C10 {

}
FuzzerInjectionPoint(12);
Object.defineProperty(C10, "importedStringConstants", { configurable: true, value: v2 });
FuzzerInjectionPoint(13);
this.WebAssembly.validate(v9, C10);