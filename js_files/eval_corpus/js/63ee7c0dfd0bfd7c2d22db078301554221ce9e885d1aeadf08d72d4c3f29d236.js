
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = `
FuzzerInjectionPoint(3);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Uint8Array.toString = f0;
FuzzerInjectionPoint(8);
const t7 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(9);
const v10 = new t7();
FuzzerInjectionPoint(10);
let [...v12] = v10.segment(Uint8Array);
FuzzerInjectionPoint(11);